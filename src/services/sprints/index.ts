import { apisData } from "@/constants";
import type { CompleteSprintPayloadInterface, CompleteSprintResultInterface, CreateSprintPayloadInterface, SprintInterface, SprintMemberInterface, UpdateSprintPayloadInterface } from "@/interfaces";
import { api } from "@/lib/api";

export const sprintsService = {
    detailHandler: (id: string) => api.get<SprintInterface>(apisData.sprints.detail(id)),
    /** Sprints are created under their project. */
    createHandler: (projectId: string, payload: CreateSprintPayloadInterface) => api.post<SprintInterface>(apisData.projects.sprints(projectId), payload),
    updateHandler: (id: string, payload: UpdateSprintPayloadInterface) => api.put<SprintInterface>(apisData.sprints.update(id), payload),
    activateHandler: (id: string) => api.patch<SprintInterface>(apisData.sprints.activate(id)),
    membersHandler: (id: string) => api.get<SprintMemberInterface[]>(apisData.sprints.members(id)),
    completeHandler: (id: string, payload: CompleteSprintPayloadInterface) => api.patch<CompleteSprintResultInterface>(apisData.sprints.complete(id), payload),
    /** Deletes the sprint and its tasks; the backend may ask for confirmation first. */
    deleteHandler: (id: string) => api.delete<{ deleted_tasks: number }>(apisData.sprints.delete(id)),
};
