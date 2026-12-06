import { usersConstants, MAX_PER_PAGE } from "@/constants";
import type { UserLiteInterface } from "@/interfaces";
import { usersService } from "@/services/users";

import { useSessionCachedList } from "../shared";

export const useUsersListLite = () => {
    const { data, isLoading, refetch } = useSessionCachedList<UserLiteInterface>(
        "users.lite",
        () => usersService.listLiteHandler({ per_page: MAX_PER_PAGE }).then((page) => page.data),
        { errorFallback: usersConstants.errors.fetchFailed, context: "users.listLite" },
    );
    return { users: data, isLoading, refetch };
};
