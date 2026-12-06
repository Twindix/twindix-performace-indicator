import { tasksConstants } from "@/constants";
import type { CreateTaskPayloadInterface, MutationHookOptions, TaskInterface } from "@/interfaces";
import { tasksService } from "@/services";

import { useMutationAction } from "../shared";

export const useCreateTask = ({ onFieldErrors }: MutationHookOptions = {}) => {
    const { mutate, isLoading } = useMutationAction(
        (sprintId: string, payload: CreateTaskPayloadInterface): Promise<TaskInterface> => tasksService.createHandler(sprintId, payload),
        {
            successMessage: tasksConstants.messages.createSuccess,
            errorFallback: tasksConstants.errors.createFailed,
            onFieldErrors,
            context: "tasks.create",
        },
    );

    return { createHandler: mutate, isLoading };
};
