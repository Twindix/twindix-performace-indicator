import { assignableRolesFor } from "@/constants/permissions";
import type { UserSummaryInterface } from "@/interfaces";
import { isUserInactive } from "@/lib/users";

import { usePermissions } from "../permissions";
import { useTarget } from "../shared";
import { useUserActivation } from "./use-user-activation";
import { useUsersList } from "./use-users-list";

/** Everything the Users page does: the list, the add-user modal, and activating / deactivating accounts. */
export const useUsersPage = () => {
    const p = usePermissions();
    const list = useUsersList();
    const addModal = useTarget<true>();
    const { activateHandler, deactivateHandler } = useUserActivation();

    const toggleActive = async (user: UserSummaryInterface) => {
        if (isUserInactive(user)) {
            const updated = await activateHandler(user.id);
            if (updated) list.patchUserLocal({ ...user, account_status: updated.account_status ?? "active" });
        } else if (await deactivateHandler(user.id)) {
            // The guide doesn't name the deactivated status value, so reload the list rather than guess it.
            list.refetch();
        }
    };

    const onCreated = (user: UserSummaryInterface) => {
        list.prependUserLocal(user);
        addModal.close();
    };

    return {
        ...list,
        isAddOpen: addModal.isOpen,
        openAdd: () => addModal.open(true),
        closeAdd: addModal.close,
        onCreated,
        toggleActive,
        canCreate: p.users.create(),
        canEdit: p.users.edit(),
        assignableRoles: p.role ? assignableRolesFor(p.role) : [],
    };
};
