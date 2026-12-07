import { LOOKUP_CACHE_KEYS, usersConstants } from "@/constants";
import type { DeactivateUserResultInterface, UserInterface } from "@/interfaces";
import { usersService } from "@/services";

import { invalidateCachedList, useMutationAction } from "../shared";

/** Pickers list active users only, so (de)activating someone refreshes them. */
const refreshUserPickers = () => invalidateCachedList(LOOKUP_CACHE_KEYS.usersLite);

/**
 * Reactivate (`PATCH /users/{id}/activate`) or deactivate (`DELETE /users/{id}`) an account.
 * Deactivating may first show the backend's warning (open tasks, projects) and resend on confirm.
 */
export const useUserActivation = () => {
    const activate = useMutationAction(
        async (id: string): Promise<UserInterface> => {
            const user = await usersService.activateHandler(id);
            refreshUserPickers();
            return user;
        },
        { successMessage: usersConstants.messages.activateSuccess, errorFallback: usersConstants.errors.activateFailed, context: "users.activate" },
    );
    const deactivate = useMutationAction(
        async (id: string): Promise<DeactivateUserResultInterface> => {
            const result = await usersService.deactivateHandler(id);
            refreshUserPickers();
            return result;
        },
        { successMessage: usersConstants.messages.deactivateSuccess, errorFallback: usersConstants.errors.deactivateFailed, context: "users.deactivate" },
    );
    return { activateHandler: activate.mutate, deactivateHandler: deactivate.mutate };
};
