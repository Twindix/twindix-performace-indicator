import { authConstants } from "@/constants";
import type { MutationHookOptions } from "@/interfaces";
import { authService } from "@/services";

import { useMutationAction } from "../shared";

/** `PUT /auth/me`: change the signed-in user's name or presence. */
export const useUpdateMe = ({ onFieldErrors }: MutationHookOptions = {}) => {
    const { mutate, isLoading } = useMutationAction(
        (updates: { full_name?: string; presence_status?: string }) => authService.updateMeHandler(updates),
        { errorFallback: authConstants.errors.updateMeFailed, onFieldErrors, context: "auth.update-me" },
    );
    return { updateHandler: mutate, isLoading };
};
