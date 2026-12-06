import { tasksConstants } from "@/constants";
import type { TaskInterface, TaskStatus } from "@/interfaces";
import { tasksService } from "@/services";

import { useMutationAction } from "../shared";

/** `PATCH /tasks/{id}/status`. On 409 CONCURRENT_STATUS_CHANGE `onConflict` reloads the task. */
export const useUpdateTaskStatus = ({ onConflict }: { onConflict?: () => void } = {}) => {
    const { mutate, isLoading } = useMutationAction(
        (id: string, status: TaskStatus): Promise<TaskInterface> => tasksService.updateStatusHandler(id, status),
        { successMessage: tasksConstants.messages.updateSuccess, errorFallback: tasksConstants.errors.updateFailed, onConflict, context: "tasks.updateStatus" },
    );
    return { updateStatusHandler: mutate, isLoading };
};
