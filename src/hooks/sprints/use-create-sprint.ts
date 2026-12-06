import { sprintsConstants } from "@/constants";
import type { CreateSprintArgs, MutationHookOptions, SprintInterface } from "@/interfaces";
import { sprintsService } from "@/services";

import { invalidateProjectSprintsCache } from "../projects/use-project-sprints";
import { useMutationAction } from "../shared";

export const useCreateSprint = ({ onFieldErrors }: MutationHookOptions = {}) => {
    const { mutate, isLoading } = useMutationAction(
        async ({ projectId, payload }: CreateSprintArgs): Promise<SprintInterface> => {
            const sprint = await sprintsService.createHandler(projectId, payload);
            invalidateProjectSprintsCache();
            return sprint;
        },
        {
            successMessage: sprintsConstants.messages.createSuccess,
            errorFallback: sprintsConstants.errors.createFailed,
            onFieldErrors,
            context: "sprint.create",
        },
    );
    return { createHandler: mutate, isLoading };
};
