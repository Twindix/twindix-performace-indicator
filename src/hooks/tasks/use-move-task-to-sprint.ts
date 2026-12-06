import { tasksConstants } from "@/constants";
import type { TaskInterface } from "@/interfaces";
import { tasksService } from "@/services";

import { useMutationAction } from "../shared";

/** 🔒 `PATCH /tasks/{id}/sprint`: move a task to another sprint (times must fit that sprint). */
export const useMoveTaskToSprint = () => {
    const { mutate, isLoading } = useMutationAction(
        (taskId: string, sprintId: string): Promise<TaskInterface> => tasksService.moveToSprintHandler(taskId, sprintId),
        { successMessage: tasksConstants.messages.movedSuccess, errorFallback: tasksConstants.errors.moveFailed, context: "tasks.moveSprint" },
    );
    return { moveHandler: mutate, isLoading };
};
