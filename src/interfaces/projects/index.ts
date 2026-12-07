import type { ListParams, Paginated } from "@/interfaces/api";
import type { UserBrief } from "@/interfaces/common";

export type ProjectStatus = "planning" | "active" | "on_hold" | "completed" | "archived";

/** `GET /projects` row. */
export interface ProjectSummaryInterface {
    id: string;
    name: string;
    status: ProjectStatus;
    sprint_count: number;
    member_count: number;
    tasks_total: number;
}

/** `GET /projects/{id}`: the summary plus every field. The list only has the summary ones. */
export interface ProjectInterface extends Partial<Omit<ProjectSummaryInterface, "id" | "name" | "status">> {
    id: string;
    name: string;
    status: ProjectStatus;
    description?: string | null;
    start_date?: string | null;
    end_date?: string | null;
    created_by?: UserBrief | null;
    created_at?: string;
    updated_at?: string;
}

export interface CreateProjectPayloadInterface {
    name: string;
    description?: string;
    start_date?: string;
    end_date?: string;
    status?: ProjectStatus;
}

export type UpdateProjectPayloadInterface = Partial<CreateProjectPayloadInterface>;

/** `GET /projects/list` (pickers). */
export interface ProjectLiteInterface {
    id: string;
    name: string;
    status: ProjectStatus;
}

export type ProjectsListResponseInterface = Paginated<ProjectInterface>;

/** Filters of `GET /projects`; `deleted=1` (admins) lists deleted projects. */
export interface ProjectsListFiltersInterface extends ListParams {
    status?: string;
    created_by?: string;
    deleted?: 0 | 1;
}

/** `GET /projects/{id}/members` row. */
export interface ProjectMemberInterface {
    id: string;
    user: UserBrief;
}
