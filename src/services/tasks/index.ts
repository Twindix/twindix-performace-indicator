import { apisData } from "@/constants";
import type { CreateTaskPayloadInterface, ListParams, TaskEventInterface, TaskInterface, TaskListParamsInterface, TaskLiteInterface, TaskStatsInterface, TaskStatus, TaskSummaryInterface, UpdateTaskPayloadInterface } from "@/interfaces";
import { api } from "@/lib/api";

export const tasksService = {
    listHandler: (sprintId: string, params?: TaskListParamsInterface) => api.list<TaskSummaryInterface>(apisData.tasks.list(sprintId), params),
    statsHandler: (sprintId: string) => api.get<TaskStatsInterface>(apisData.tasks.stats(sprintId)),
    listLiteHandler: (params?: { project_id?: string; sprint_id?: string; status?: string; exclude_done?: 1; search?: string; per_page?: number }) =>
        api.list<TaskLiteInterface>(apisData.tasks.listLite, params),
    detailHandler: (id: string) => api.get<TaskInterface>(apisData.tasks.detail(id)),
    createHandler: (sprintId: string, payload: CreateTaskPayloadInterface) => api.post<TaskInterface>(apisData.tasks.create(sprintId), payload),
    updateHandler: (id: string, payload: UpdateTaskPayloadInterface) => api.put<TaskInterface>(apisData.tasks.update(id), payload),
    updateStatusHandler: (id: string, status: TaskStatus) => api.patch<TaskInterface>(apisData.tasks.updateStatus(id), { status }),
    moveToSprintHandler: (id: string, sprintId: string) => api.patch<TaskInterface>(apisData.tasks.moveSprint(id), { sprint_id: sprintId }),
    historyHandler: (id: string, params?: ListParams) => api.list<TaskEventInterface>(apisData.tasks.history(id), params),
    deleteHandler: (id: string) => api.delete<null>(apisData.tasks.delete(id)),
};
