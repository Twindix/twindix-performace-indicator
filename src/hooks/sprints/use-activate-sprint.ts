import { sprintsConstants } from "@/constants";
import type { SprintInterface } from "@/interfaces";
import { sprintsService } from "@/services";

import { invalidateProjectSprintsCache } from "../projects/use-project-sprints";
import { useMutationAction } from "../shared";

export const useActivateSprint = () => {
    const { mutate, isLoading } = useMutationAction(
        async (id: string): Promise<SprintInterface> => {
            const sprint = await sprintsService.activateHandler(id);
            invalidateProjectSprintsCache();
            return sprint;
        },
        {
            successMessage: sprintsConstants.messages.activateSuccess,
            errorFallback: sprintsConstants.errors.activateFailed,
            context: "sprint.activate",
        },
    );
    return { activateHandler: mutate, isLoading };
};
