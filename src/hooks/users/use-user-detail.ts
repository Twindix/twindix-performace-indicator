import { usersConstants } from "@/constants";
import type { UserInterface } from "@/interfaces";
import { usersService } from "@/services";

import { useQueryAction } from "../shared";

/** `GET /users/{id}`: every field of one user (private fields only for admins or the user themself). */
export const useUserDetail = (userId: string | undefined) => {
    const { data, isLoading, isError, refetch, setData } = useQueryAction<UserInterface>(
        () => usersService.detailHandler(userId!),
        [userId],
        { enabled: !!userId, errorFallback: usersConstants.errors.detailFetchFailed, context: "users.detail" },
    );
    return { user: data ?? null, isLoading, isError, refetch, setUser: setData };
};
