import { usersConstants } from "@/constants";
import type { DeactivateUserResultInterface, UserInterface } from "@/interfaces";
import { usersService } from "@/services";

import { useMutationAction } from "../shared";

/**
 * Reactivate (`PATCH /users/{id}/activate`) or deactivate (`DELETE /users/{id}`) an account.
 * Deactivating may first show the backend's warning (open tasks, projects) and resend on confirm.
 */
export const useUserActivation = () => {
    const activate = useMutationAction(
        (id: string): Promise<UserInterface> => usersService.activateHandler(id),
        { successMessage: usersConstants.messages.activateSuccess, errorFallback: usersConstants.errors.activateFailed, context: "users.activate" },
    );
    const deactivate = useMutationAction(
        (id: string): Promise<DeactivateUserResultInterface> => usersService.deactivateHandler(id),
        { successMessage: usersConstants.messages.deactivateSuccess, errorFallback: usersConstants.errors.deactivateFailed, context: "users.deactivate" },
    );
    return { activateHandler: activate.mutate, deactivateHandler: deactivate.mutate };
};
