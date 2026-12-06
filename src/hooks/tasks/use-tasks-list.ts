
import { tasksConstants } from "@/constants";
import type { TaskInterface, TasksListFilters } from "@/interfaces";
import { tasksService } from "@/services";

import { usePaginatedQuery } from "../shared";

export const useTasksList = (sprintId: string, filters: TasksListFilters = {}) => {
    const { status, assigned_to, priority, type, search, sort_by, sort_order, initialPerPage = 100 } = filters;

    const { items, meta, page, perPage, isLoading, isError, setPage, setPerPage, refetch, patchItem, removeItem, prependItem } = usePaginatedQuery<TaskInterface>(
        ({ page, per_page }) => tasksService.listHandler(sprintId, {
            status, assigned_to, priority, type, search, sort_by, sort_order,
            page, per_page,
        }),
        [sprintId, status, assigned_to, priority, type, search, sort_by, sort_order],
        {
            enabled: !!sprintId,
            errorFallback: tasksConstants.errors.fetchFailed,
            context: "tasks.list",
            initialPerPage,
        },
    );

    return { tasks: items, meta, page, perPage, isLoading, isError, setPage, setPerPage, refetch, patchTaskLocal: patchItem, removeTaskLocal: removeItem, addTaskLocal: prependItem };
};
