import { toast } from "sonner";

import { API_ERROR_CODES, CONFIRMATION_DECLINED_CODE, NETWORK_ERROR_CODE, SESSION_ENDING_CODES } from "@/constants/api";
import { msgsConstants } from "@/constants/msgs";
import { t } from "@/hooks/shared/use-settings";
import type { RunActionOptions } from "@/interfaces";

import { ApiError } from "./error";

const devLog = (context: string | undefined, err: unknown) => {
    if (import.meta.env.DEV) console.error(`[${context ?? "action"}]`, err);
};

/** The message to show for a failure, following the guide's handling table. */
const messageFor = (err: ApiError | null, fallback?: string): string => {
    switch (err?.code) {
        case NETWORK_ERROR_CODE: return msgsConstants.network;
        case API_ERROR_CODES.tooManyRequests: return msgsConstants.tryLater;
        case API_ERROR_CODES.serverError:
        case API_ERROR_CODES.timeout: return msgsConstants.generic;
        default: return err?.message || fallback || msgsConstants.generic;
    }
};

/**
 * Run one request with the shared handling: success toast, and on failure the behaviour the
 * backend guide asks for (field errors, conflict reload, rate limit, generic errors…).
 * Returns null on failure unless `rethrow` is set.
 */
export const runAction = async <T>(fn: () => Promise<T>, options: RunActionOptions = {}): Promise<T | null> => {
    const { successMessage, errorFallback, onFieldErrors, onConflict, silent = false, rethrow = false, context } = options;

    try {
        const result = await fn();
        if (successMessage && !silent) toast.success(t(successMessage));
        return result;
    } catch (err) {
        const apiError = err instanceof ApiError ? err : null;
        const code = apiError?.code;
        devLog(context, err);

        // The user said no to a warning, or the session ended (the app is already going to login).
        const handledElsewhere = code === CONFIRMATION_DECLINED_CODE || (!!code && SESSION_ENDING_CODES.includes(code));

        if (!handledElsewhere) {
            if (code === API_ERROR_CODES.validationFailed && apiError?.fieldErrors && onFieldErrors) {
                onFieldErrors(apiError.fieldErrors);
            } else if (!silent) {
                toast.error(t(messageFor(apiError, errorFallback)));
            }
            if (code === API_ERROR_CODES.concurrentStatusChange) onConflict?.();
        }

        if (rethrow) throw err;
        return null;
    }
};
