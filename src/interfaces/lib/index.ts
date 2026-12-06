import type { EMPTY_USER_FORM } from "@/constants/users";


/* from lib/api/handle-action.ts */
export interface RunActionOptions {
    successMessage?: string;
    errorFallback?: string;
    /** Receives `errors` of a 422 VALIDATION_FAILED, to show under the form fields. */
    onFieldErrors?: (errors: Record<string, string[]>) => void;
    /** Called on 409 CONCURRENT_STATUS_CHANGE, to reload the item. */
    onConflict?: () => void;
    /** No toasts. */
    silent?: boolean;
    /** Throw the ApiError after handling instead of returning null. */
    rethrow?: boolean;
    context?: string;
}

/* from lib/users/index.ts */
export type UserFormErrors = Partial<Record<keyof UserFormState, string>>;

/* from lib/users/index.ts */
export type UserFormState = typeof EMPTY_USER_FORM;

