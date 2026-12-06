import { sprintsConstants } from "@/constants";
import type { MutationHookOptions, SprintInterface, UpdateSprintPayloadInterface } from "@/interfaces";
import { sprintsService } from "@/services";

import { invalidateProjectSprintsCache } from "../projects/use-project-sprints";
import { useMutationAction } from "../shared";

export const useUpdateSprint = ({ onFieldErrors }: MutationHookOptions = {}) => {
    const { mutate, isLoading } = useMutationAction(
        async (id: string, payload: UpdateSprintPayloadInterface): Promise<SprintInterface> => {
            const sprint = await sprintsService.updateHandler(id, payload);
            invalidateProjectSprintsCache();
            return sprint;
        },
        {
            successMessage: sprintsConstants.messages.updateSuccess,
            errorFallback: sprintsConstants.errors.updateFailed,
            onFieldErrors,
            context: "sprint.update",
        },
    );
    return { updateHandler: mutate, isLoading };
};
