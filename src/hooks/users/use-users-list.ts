import { usersConstants } from "@/constants";
import type { UseUsersListOptions, UserSummaryInterface } from "@/interfaces";
import { usersService } from "@/services/users";

import { usePaginatedQuery } from "../shared";

export const useUsersList = (options: UseUsersListOptions = {}) => {
    const { search, role, project_id, status, sort_by, sort_order, initialPerPage } = options;

    const { items, meta, page, perPage, isLoading, isError, setPage, setPerPage, refetch, patchItem, removeItem, prependItem } = usePaginatedQuery<UserSummaryInterface>(
        ({ page, per_page }) => usersService.listHandler({ page, per_page, search, role, project_id, status, sort_by, sort_order }),
        [search, role, project_id, status, sort_by, sort_order],
        { errorFallback: usersConstants.errors.fetchFailed, context: "users.list", initialPerPage },
    );

    return { users: items, meta, page, perPage, isLoading, isError, setPage, setPerPage, refetch, patchUserLocal: patchItem, prependUserLocal: prependItem, removeUserLocal: removeItem };
};
