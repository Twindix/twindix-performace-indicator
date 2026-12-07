import { LOOKUP_CACHE_KEYS, usersConstants } from "@/constants";
import type { CreateUserPayloadInterface, MutationHookOptions, UserInterface } from "@/interfaces";
import { usersService } from "@/services/users";

import { invalidateCachedList, useMutationAction } from "../shared";

/** 🔒 `POST /users`. The new user appears in every user picker straight away. */
export const useUsersCreate = ({ onFieldErrors }: MutationHookOptions = {}) => {
    const { mutate, isLoading } = useMutationAction(
        async (payload: CreateUserPayloadInterface): Promise<UserInterface> => {
            const user = await usersService.createHandler(payload);
            invalidateCachedList(LOOKUP_CACHE_KEYS.usersLite);
            return user;
        },
        { successMessage: usersConstants.messages.createSuccess, errorFallback: usersConstants.errors.createFailed, onFieldErrors, context: "users.create" },
    );
    return { create: mutate, isLoading };
};
