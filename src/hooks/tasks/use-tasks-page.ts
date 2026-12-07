import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { TASK_FILTER_KEYS } from "@/constants";
import type { TaskInterface, TaskStatus } from "@/interfaces";
import { useAppSelector } from "@/store";

import { usePermissions } from "../permissions";
import { useReadOnlyScope } from "../projects/use-read-only-scope";
import { useDebounce, useFilters, useTarget } from "../shared";
import { useUsersListLite } from "../users";
import { useGetTask } from "./use-get-task";
import { useTaskStats } from "./use-task-stats";
import { useTasksList } from "./use-tasks-list";
import { useUpdateTaskStatus } from "./use-update-task-status";

/**
 * Everything the Tasks page does: filters and search, the list and its totals,
 * the open task (also from a `?taskId=` link), moving a task on, and the add-task modal.
 */
export const useTasksPage = () => {
    const activeSprintId = useAppSelector((state) => state.sprint.activeSprintId);
    const { isReadOnly } = useReadOnlyScope();
    const canCreate = usePermissions().tasks.create() && !isReadOnly;
    const filters = useFilters(TASK_FILTER_KEYS);
    const [search, setSearch] = useState("");
    const debouncedSearch = useDebounce(search);

    const list = useTasksList(activeSprintId, { ...filters.params, search: debouncedSearch || undefined });
    const { stats } = useTaskStats(activeSprintId);
    const { users } = useUsersListLite();
    const { getHandler: getTask } = useGetTask();

    const selected = useTarget<TaskInterface>();
    const addModal = useTarget<true>();
    const { patchTaskLocal } = list;

    /** Reload one task from the server and update both the list and the open modal. */
    const refreshTask = useCallback(async (id: string) => {
        const fresh = await getTask(id);
        if (fresh) {
            patchTaskLocal(fresh);
            if (selected.target?.id === fresh.id) selected.open(fresh);
        }
        return fresh;
    }, [getTask, patchTaskLocal, selected]);

    // Open a task linked as ?taskId=…, then drop the parameter.
    const [searchParams, setSearchParams] = useSearchParams();
    const linkedTaskId = searchParams.get("taskId");
    useEffect(() => {
        if (!linkedTaskId) return;
        getTask(linkedTaskId).then((task) => {
            if (task) selected.open(task);
            setSearchParams((prev) => { const next = new URLSearchParams(prev); next.delete("taskId"); return next; }, { replace: true });
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [linkedTaskId]);

    // Fetch the full task when one is opened.
    const openedId = selected.target?.id;
    useEffect(() => {
        if (openedId) refreshTask(openedId);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [openedId]);

    // On 409 CONCURRENT_STATUS_CHANGE someone else moved it first: reload the task.
    const { updateStatusHandler } = useUpdateTaskStatus({ onConflict: () => { if (selected.target) refreshTask(selected.target.id); } });

    const moveTask = useCallback(async (task: TaskInterface, status: TaskStatus) => {
        const updated = await updateStatusHandler(task.id, status);
        if (updated) {
            patchTaskLocal(updated);
            if (selected.target?.id === updated.id) selected.open(updated);
        }
        return !!updated;
    }, [updateStatusHandler, patchTaskLocal, selected]);

    /** Apply a partial change to a task in the list and in the open modal. */
    const patchTask = useCallback((id: string, updates: Partial<TaskInterface>) => {
        const existing = list.tasks.find((task) => task.id === id);
        if (!existing) return;
        const merged = { ...existing, ...updates };
        patchTaskLocal(merged);
        if (selected.target?.id === id) selected.open(merged);
    }, [list.tasks, patchTaskLocal, selected]);

    const clearFilters = () => { filters.reset(); setSearch(""); };
    const isFiltered = filters.isFiltered || !!search;

    return {
        activeSprintId,
        tasks: list.tasks,
        isLoading: list.isLoading,
        isError: list.isError,
        refetch: list.refetch,
        removeTaskLocal: list.removeTaskLocal,
        addTaskLocal: list.addTaskLocal,
        totals: {
            tasks: stats?.total_tasks ?? list.tasks.length,
            donePoints: stats?.story_points.used ?? 0,
            totalPoints: stats?.story_points.total ?? 0,
        },
        users,
        filters: filters.filters,
        setFilter: filters.setFilter,
        search,
        setSearch,
        isFiltered,
        clearFilters,
        selectedTask: selected.target,
        openTask: selected.open,
        closeTask: selected.close,
        patchTask,
        moveTask,
        isAddOpen: addModal.isOpen,
        openAdd: () => addModal.open(true),
        closeAdd: addModal.close,
        canCreate,
        isReadOnly,
    };
};
