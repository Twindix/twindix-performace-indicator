import { apisData } from "@/constants";
import type { CreateProjectPayloadInterface, ListParams, ProjectInterface, ProjectLiteInterface, ProjectsListFiltersInterface, SprintInterface, UpdateProjectPayloadInterface } from "@/interfaces";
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
};
