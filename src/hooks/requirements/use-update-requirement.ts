import { requirementsConstants } from "@/constants/requirements";
import type { MutationHookOptions, RequirementInterface, UpdateRequirementPayloadInterface } from "@/interfaces";
import { requirementsService } from "@/services";

import { useMutationAction } from "../shared";

export const useUpdateRequirement = ({ onFieldErrors }: MutationHookOptions = {}) => {
    const { mutate, isLoading } = useMutationAction(
        (id: string, payload: UpdateRequirementPayloadInterface): Promise<RequirementInterface> => requirementsService.updateHandler(id, payload),
        {
            successMessage: requirementsConstants.messages.updateSuccess,
            errorFallback: requirementsConstants.errors.updateFailed,
            onFieldErrors,
            context: "requirements.update",
        },
    );

    return { updateHandler: mutate, isLoading };
};
