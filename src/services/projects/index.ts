import { apisData } from "@/constants";
import type { CreateProjectPayloadInterface, ListParams, ProjectInterface, ProjectMemberInterface, ProjectLiteInterface, ProjectsListFiltersInterface, SprintInterface, UpdateProjectPayloadInterface } from "@/interfaces";
import { api } from "@/lib/api";

export const projectsService = {
    listHandler: (params?: ProjectsListFiltersInterface) => api.list<ProjectInterface>(apisData.projects.list, params),
    listLiteHandler: (params?: ListParams) => api.list<ProjectLiteInterface>(apisData.projects.listLite, params),
    detailHandler: (id: string) => api.get<ProjectInterface>(apisData.projects.detail(id)),
    createHandler: (payload: CreateProjectPayloadInterface) => api.post<ProjectInterface>(apisData.projects.create, payload),
    updateHandler: (id: string, payload: UpdateProjectPayloadInterface) => api.put<ProjectInterface>(apisData.projects.update(id), payload),
    /** Hides the project and everything in it; the backend may ask for confirmation first. */
    deleteHandler: (id: string) => api.delete<null>(apisData.projects.delete(id)),
    restoreHandler: (id: string) => api.patch<ProjectInterface>(apisData.projects.restore(id)),
    sprintsHandler: (id: string, params?: ListParams) => api.list<SprintInterface>(apisData.projects.sprints(id), params),
    membersHandler: (id: string, params?: ListParams) => api.list<ProjectMemberInterface>(apisData.projects.members(id), params),
    addMemberHandler: (id: string, userId: string) => api.post<ProjectMemberInterface>(apisData.projects.members(id), { user_id: userId }),
    /** Removes the member; the backend asks first when they have open tasks in the project. */
    removeMemberHandler: (id: string, userId: string) => api.delete<{ closed_tasks: number }>(apisData.projects.member(id, userId)),
};
