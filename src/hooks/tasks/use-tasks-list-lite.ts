import { MAX_PER_PAGE } from "@/constants";
import { tasksConstants } from "@/constants/tasks";
import type { TaskLiteInterface, TasksListLiteParams } from "@/interfaces";
import { tasksService } from "@/services";

import { useQueryAction } from "../shared";

/** Task picker list (`GET /tasks/list`). */
export const useTasksListLite = ({ exclude_done, ...params }: TasksListLiteParams = {}) => {
    const { data, isLoading, refetch } = useQueryAction<TaskLiteInterface[]>(
        async () => (await tasksService.listLiteHandler({ ...params, exclude_done: exclude_done ? 1 : undefined, per_page: MAX_PER_PAGE })).data,
        [params.sprint_id, params.project_id, params.status, params.search, exclude_done],
        { errorFallback: tasksConstants.errors.fetchFailed, initialData: [], context: "tasks.listLite" },
    );
    return { tasks: data ?? [], isLoading, refetch };
};
