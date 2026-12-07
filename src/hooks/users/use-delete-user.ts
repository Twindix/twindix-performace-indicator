import { LOOKUP_CACHE_KEYS, usersConstants } from "@/constants";
import type { PermanentDeleteUserResultInterface } from "@/interfaces";
import { usersService } from "@/services";

import { invalidateCachedList, useMutationAction } from "../shared";

/**
 * Erase a user for good (`DELETE /users/{id}/permanent`). The backend always shows its warning
 * first and runs only on confirm; their tasks stay, unassigned.
 */
export const useDeleteUser = () => {
    const { mutate, isLoading } = useMutationAction(
        async (id: string): Promise<PermanentDeleteUserResultInterface> => {
            const result = await usersService.permanentDeleteHandler(id);
            invalidateCachedList(LOOKUP_CACHE_KEYS.usersLite);
            return result;
        },
        { successMessage: usersConstants.messages.deleteSuccess, errorFallback: usersConstants.errors.deleteFailed, context: "users.delete" },
    );
    return { deleteHandler: mutate, isLoading };
};
