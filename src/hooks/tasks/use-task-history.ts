import { MAX_PER_PAGE, tasksConstants } from "@/constants";
import type { TaskEventInterface } from "@/interfaces";
import { tasksService } from "@/services";

import { useQueryAction } from "../shared";

/** `GET /tasks/{id}/history`, newest first. Loads only while `enabled` (the history view is open). */
export const useTaskHistory = (taskId: string | undefined, enabled: boolean) => {
    const { data, isLoading, isError, refetch } = useQueryAction<TaskEventInterface[]>(
        async () => (await tasksService.historyHandler(taskId!, { per_page: MAX_PER_PAGE })).data,
        [taskId, enabled],
        { enabled: !!taskId && enabled, errorFallback: tasksConstants.errors.historyFailed, initialData: [], context: "tasks.history" },
    );
    return { events: data ?? [], isLoading, isError, refetch };
};
