import { assignableRolesFor } from "@/constants/permissions";
import type { RoleTier, UserSummaryInterface } from "@/interfaces";
import { isUserInactive } from "@/lib/users";

import { useAuth } from "../auth/use-auth";
import { usePermissions } from "../permissions";
import { useTarget } from "../shared";
import { useChangeUserRole } from "./use-change-user-role";
import { useDeleteUser } from "./use-delete-user";
import { useUserActivation } from "./use-user-activation";
import { useUserDetail } from "./use-user-detail";
import { useUsersList } from "./use-users-list";

/**
 * Everything the Users page does: the list, the add-user modal, the user details window
 * (with role change), activating / deactivating accounts, and deleting them for good.
 */
export const useUsersPage = () => {
    const p = usePermissions();
    const { user: me } = useAuth();
    const list = useUsersList();
    const addModal = useTarget<true>();
    const opened = useTarget<UserSummaryInterface>();
    const detail = useUserDetail(opened.target?.id);
    const { activateHandler, deactivateHandler } = useUserActivation();
    const { changeRoleHandler, isLoading: isChangingRole } = useChangeUserRole();
    const { deleteHandler, isLoading: isDeleting } = useDeleteUser();

    const toggleActive = async (user: UserSummaryInterface) => {
        if (isUserInactive(user)) {
            const updated = await activateHandler(user.id);
            if (updated) list.patchUserLocal({ ...user, account_status: updated.account_status ?? "active" });
        } else if (await deactivateHandler(user.id)) {
            // The guide doesn't name the deactivated status value, so reload rather than guess it.
            list.refetch();
        }
        if (opened.target?.id === user.id) detail.refetch();
    };

    /** Erases the user for good (the backend asks first), then drops them from the list. */
    const deleteUser = async (user: UserSummaryInterface) => {
        if (!(await deleteHandler(user.id))) return;
        list.removeUserLocal(user.id);
        if (opened.target?.id === user.id) opened.close();
    };

    const changeRole = async (role: RoleTier) => {
        const target = opened.target;
        if (!target) return;
        const updated = await changeRoleHandler(target.id, role);
        if (updated) {
            detail.setUser(updated);
            list.patchUserLocal({ ...target, role_tier: updated.role_tier });
        }
    };

    const onCreated = (user: UserSummaryInterface) => {
        list.prependUserLocal(user);
        addModal.close();
    };

    const isSelf = !!opened.target && opened.target.id === me?.id;

    return {
        ...list,
        isAddOpen: addModal.isOpen,
        openAdd: () => addModal.open(true),
        closeAdd: addModal.close,
        onCreated,
        toggleActive,
        deleteUser,
        isDeleting,
        openedUser: opened.target,
        openUser: opened.open,
        closeUser: opened.close,
        detail,
        changeRole,
        isChangingRole,
        canCreate: p.users.create(),
        canEdit: p.users.edit(),
        // Admins can't change their own role, deactivate or delete themselves (OWN_ROLE / OWN_ACCOUNT).
        canChangeRole: p.users.changeRole() && !isSelf,
        canToggleOpenedUser: p.users.deactivate() && !isSelf,
        canDeleteOpenedUser: p.users.delete() && !isSelf,
        canManageUser: (user: UserSummaryInterface) => p.users.deactivate() && user.id !== me?.id,
        canDeleteUser: (user: UserSummaryInterface) => p.users.delete() && user.id !== me?.id,
        assignableRoles: p.role ? assignableRolesFor(p.role) : [],
    };
};
