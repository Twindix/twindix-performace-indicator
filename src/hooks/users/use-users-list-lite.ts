import { LOOKUP_CACHE_KEYS, MAX_PER_PAGE, usersConstants } from "@/constants";
import type { UserLiteInterface } from "@/interfaces";
import { usersService } from "@/services/users";

import { useSessionCachedList } from "../shared";

export const useUsersListLite = () => {
    const { data, isLoading, refetch } = useSessionCachedList<UserLiteInterface>(
        LOOKUP_CACHE_KEYS.usersLite,
        () => usersService.listLiteHandler({ per_page: MAX_PER_PAGE }).then((page) => page.data),
        { errorFallback: usersConstants.errors.fetchFailed, context: "users.listLite" },
    );
    return { users: data, isLoading, refetch };
};
