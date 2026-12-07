import { tasksService } from "@/services";

import { useQueryAction } from "../shared";

/** Task totals for a sprint. */
export const useTaskStats = (sprintId: string) => {
    const { data, refetch } = useQueryAction(
        () => tasksService.statsHandler(sprintId),
        [sprintId],
        { enabled: !!sprintId, silent: true, context: "tasks.stats" },
    );
    return { stats: data ?? null, refetch };
};
