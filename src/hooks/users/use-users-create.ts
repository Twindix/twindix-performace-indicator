import { usersConstants } from "@/constants";
import type { UserInterface } from "@/interfaces/common";
import type { CreateUserPayloadInterface } from "@/interfaces/users";
import { usersService } from "@/services/users";

import { useMutationAction } from "../shared";
import type { MutationHookOptions } from "@/interfaces";

export const useUsersCreate = ({ onFieldErrors }: MutationHookOptions = {}) => {
    const { mutate, isLoading } = useMutationAction(
        (payload: CreateUserPayloadInterface): Promise<UserInterface> => usersService.createHandler(payload),
        {
            successMessage: usersConstants.messages.createSuccess,
            errorFallback: usersConstants.errors.createFailed,
            onFieldErrors,
            context: "users.create",
        },
    );

    return { create: mutate, isLoading };
};
