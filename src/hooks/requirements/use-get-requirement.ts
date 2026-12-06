import { MAX_PER_PAGE, requirementsConstants } from "@/constants";
import type { RequirementInterface } from "@/interfaces";
import { requirementsService } from "@/services";

import { useMutationAction } from "../shared";

/** Loads a task's whole checklist. */
export const useGetRequirement = () => {
    const { mutate, isLoading } = useMutationAction(
        async (taskId: string): Promise<RequirementInterface[]> => (await requirementsService.listHandler(taskId, { per_page: MAX_PER_PAGE })).data,
        { errorFallback: requirementsConstants.errors.fetchFailed, context: "requirements.list" },
    );
    return { getAllHandler: mutate, isLoading };
};
