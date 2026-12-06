import { requirementsConstants } from "@/constants/requirements";
import type { RequirementInterface } from "@/interfaces";
import { requirementsService } from "@/services";

import { useMutationAction } from "../shared";

export const useToggleRequirement = () => {
    const { mutate, isLoading } = useMutationAction(
        (id: string, isDone?: boolean): Promise<RequirementInterface> => requirementsService.toggleHandler(id, isDone),
        {
            successMessage: requirementsConstants.messages.toggleSuccess,
            errorFallback: requirementsConstants.errors.toggleFailed,
            context: "requirements.toggle",
        },
    );

    return { toggleHandler: mutate, isLoading };
};
