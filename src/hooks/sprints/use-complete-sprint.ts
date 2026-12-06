import { sprintsConstants } from "@/constants";
import type { CompleteSprintResultInterface } from "@/interfaces";
import { sprintsService } from "@/services";

import { invalidateProjectSprintsCache } from "../projects/use-project-sprints";
import { useMutationAction } from "../shared";

/** 🔒 `PATCH /sprints/{id}/complete`: unfinished tasks move to `carryOverTo`, or close as not_done without it. */
export const useCompleteSprint = () => {
    const { mutate, isLoading } = useMutationAction(
        async (id: string, carryOverTo?: string): Promise<CompleteSprintResultInterface> => {
            const result = await sprintsService.completeHandler(id, carryOverTo ? { carry_over_to: carryOverTo } : {});
            invalidateProjectSprintsCache();
            return result;
        },
        { successMessage: sprintsConstants.messages.completeSuccess, errorFallback: sprintsConstants.errors.completeFailed, context: "sprint.complete" },
    );
    return { completeHandler: mutate, isLoading };
};
