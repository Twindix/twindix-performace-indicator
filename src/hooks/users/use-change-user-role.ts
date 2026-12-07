import { usersConstants } from "@/constants";
import type { RoleTier, UserInterface } from "@/interfaces";
import { usersService } from "@/services";

import { useMutationAction } from "../shared";

/** 🔒 `PATCH /users/{id}/role`: promote or demote. Not your own role (OWN_ROLE), not the last admin (LAST_ADMIN). */
export const useChangeUserRole = () => {
    const { mutate, isLoading } = useMutationAction(
        (id: string, role: RoleTier): Promise<UserInterface> => usersService.changeRoleHandler(id, role),
        { successMessage: usersConstants.messages.roleSuccess, errorFallback: usersConstants.errors.roleFailed, context: "users.role" },
    );
    return { changeRoleHandler: mutate, isLoading };
};
