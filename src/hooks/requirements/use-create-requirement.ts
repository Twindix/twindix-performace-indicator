import { requirementsConstants } from "@/constants/requirements";
import type { CreateRequirementPayloadInterface, MutationHookOptions, RequirementInterface } from "@/interfaces";
import { requirementsService } from "@/services";

import { useMutationAction } from "../shared";

export const useCreateRequirement = ({ onFieldErrors }: MutationHookOptions = {}) => {
    const { mutate, isLoading } = useMutationAction(
        (taskId: string, payload: CreateRequirementPayloadInterface): Promise<RequirementInterface> => requirementsService.createHandler(taskId, payload),
        {
            successMessage: requirementsConstants.messages.createSuccess,
            errorFallback: requirementsConstants.errors.createFailed,
            onFieldErrors,
            context: "requirements.create",
        },
    );

    return { createHandler: mutate, isLoading };
};
