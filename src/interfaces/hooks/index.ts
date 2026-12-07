import type { RoleTier } from "../constants";
import type { authPolicy } from "@/hooks/permissions/auth.policy";
import type { projectsPolicy } from "@/hooks/permissions/projects.policy";
import type { sprintsPolicy } from "@/hooks/permissions/sprints.policy";
import type { tasksPolicy } from "@/hooks/permissions/tasks.policy";
import type { usersPolicy } from "@/hooks/permissions/users.policy";
import type { RunActionOptions } from "../lib";

import type { CreateSprintPayloadInterface, Paginated, Pagination, ProjectInterface, SprintInterface, TaskInterface, TaskStatus, UserInterface, UserListParamsInterface } from "@/interfaces";

/* from hooks/auth/use-auth.ts */
export interface LoginOptions {
    onFieldErrors?: (errors: FieldErrors) => void;
}

/* from hooks/permissions/helpers.ts */
export interface Ctx {
    role: RoleTier;
    userId: string;
}

/* from hooks/permissions/use-permissions.ts */
export type Predicate = (ctx: Ctx, ...args: unknown[]) => boolean;

/* from hooks/permissions/use-permissions.ts */
export type Module = Record<string, Predicate>;

/* from hooks/permissions/use-permissions.ts */
export type BoundModule<M> = {
    [K in keyof M]: M[K] extends (ctx: Ctx, ...args: infer A) => boolean
        ? (...args: A) => boolean
        : never;
};

/* from hooks/projects/forms/use-project-form.ts */
export interface UseProjectFormArgs {
    /** The project being edited; null creates a new one. */
    editTarget: ProjectInterface | null;
    isOpen: boolean;
    onSaved: (project: ProjectInterface, created: boolean) => void;
}

/* from hooks/projects/use-projects-list.ts */
export interface UseProjectsListOptions {
    status?: string;
    /** Admins: list deleted projects instead. */
    deleted?: boolean;
    initialPerPage?: number;
}

/* from hooks/shared/use-form-errors.ts */
export type FieldErrors = Record<string, string[]>;

/* from hooks/shared/use-form.ts */
export interface UseFormOptions<T> {
    initialValues: T | (() => T);
    /** Client-side check before submit; return one message per bad field (empty object = valid). */
    validate?: (values: T) => Partial<Record<keyof T & string, string>>;
    /** Send the values. Return something truthy on success; null/false keeps the form open. */
    onSubmit: (values: T) => Promise<unknown>;
    /** Runs after a successful submit (close the modal, navigate…). */
    onSuccess?: (result: unknown) => void;
}

/* from hooks/shared/use-mutation-action.ts */
export interface MutationHookOptions {
    onFieldErrors?: (errors: FieldErrors) => void;
}

/* from hooks/shared/use-paginated-query.ts */
export interface UsePaginatedQueryOptions extends RunActionOptions {
    enabled?: boolean;
    initialPage?: number;
    initialPerPage?: number;
}

/* from hooks/shared/use-paginated-query.ts */
export interface UsePaginatedQueryResult<T> {
    items: T[];
    meta: Pagination | null;
    page: number;
    perPage: number;
    isLoading: boolean;
    /** The last load failed (the error toast was already shown). */
    isError: boolean;
    setPage: (page: number) => void;
    setPerPage: (perPage: number) => void;
    refetch: () => Promise<Paginated<T> | null>;
    setItems: (updater: T[] | ((prev: T[]) => T[])) => void;
    /** Merge an updated record into the list (matched by id). */
    patchItem: (item: T) => void;
    /** Replace the record if it is in the list, otherwise append it. */
    upsertItem: (item: T) => void;
    removeItem: (id: string) => void;
    prependItem: (item: T) => void;
}

/* from hooks/shared/use-query-action.ts */
export interface UseQueryActionOptions<T> extends RunActionOptions {
    enabled?: boolean;
    initialData?: T;
}

/* from hooks/shared/use-session-cached-list.ts */
export interface CacheEntry {
    data: unknown[] | null;
    at: number;
    inflight: Promise<unknown[]> | null;
}

/* from hooks/shared/use-session-cached-list.ts */
export interface UseSessionCachedListOptions {
    errorFallback?: string;
    silent?: boolean;
    context?: string;
    /** Skip fetching (e.g. while a required id is still empty). */
    enabled?: boolean;
    /** How long an entry stays fresh. Without it, an entry lives for the whole session. */
    ttlMs?: number;
}

/* from hooks/shared/use-settings.ts */
export interface AppSettings {
    compactView: boolean;
    language: "en" | "ar";
    dateFormat: "MMM D, YYYY" | "DD/MM/YYYY" | "MM/DD/YYYY" | "YYYY-MM-DD";
}

/* from hooks/sprints/forms/use-sprint-form.ts */
export interface UseSprintFormArgs {
    /** The sprint being edited; null creates one in the active project. */
    editTarget: SprintInterface | null;
    isOpen: boolean;
    onSaved: (sprint: SprintInterface) => void;
}

/* from hooks/sprints/use-create-sprint.ts */
export interface CreateSprintArgs {
    projectId: string;
    payload: CreateSprintPayloadInterface;
}

/* from hooks/sprints/use-sprints-list.ts */
export interface UseSprintsListOptions {
    initialPerPage?: number;
}

/* from hooks/tasks/forms/use-add-task-form.ts */
export interface UseAddTaskFormArgs {
    isOpen: boolean;
    onCreated: (task: TaskInterface) => void;
}

/* from hooks/tasks/use-task-detail.ts */
export interface UseTaskDetailArgs {
    task: TaskInterface | null;
    patchTask: (id: string, updates: Partial<TaskInterface>) => void;
    removeTaskLocal: (id: string) => void;
    /** Resolves to true when the status change was saved. */
    moveTask: (task: TaskInterface, status: TaskStatus) => Promise<boolean>;
    onClose: () => void;
    /** The project or sprint is on hold / completed and the user is a member. */
    isReadOnly: boolean;
    /** Both the project and the sprint are active; tasks can only be made ready or started then. */
    isWorkActive: boolean;
}

/* from hooks/tasks/use-tasks-list-lite.ts */
export interface TasksListLiteParams {
    sprint_id?: string;
    project_id?: string;
    status?: string;
    /** Leave out finished tasks. */
    exclude_done?: boolean;
    search?: string;
}

/* from hooks/tasks/use-tasks-list.ts */
export interface TasksListFilters {
    status?: string;
    assigned_to?: string;
    priority?: string;
    type?: string;
    search?: string;
    sort_by?: string;
    sort_order?: "asc" | "desc";
    initialPerPage?: number;
}

/* from hooks/users/forms/use-user-form.ts */
export interface UseUserFormArgs {
    isOpen: boolean;
    onCreated: (user: UserInterface) => void;
}

/* from hooks/users/use-users-list.ts */
export interface UseUsersListOptions {
    search?: string;
    role?: RoleTier;
    project_id?: string;
    status?: string;
    sort_by?: UserListParamsInterface["sort_by"];
    sort_order?: "asc" | "desc";
    initialPerPage?: number;
}

/* from hooks/permissions/use-permissions.ts */
export interface Permissions {
    role: RoleTier | null;
    userId: string | null;
    auth: BoundModule<typeof authPolicy>;
    sprints: BoundModule<typeof sprintsPolicy>;
    projects: BoundModule<typeof projectsPolicy>;
    tasks: BoundModule<typeof tasksPolicy>;
    users: BoundModule<typeof usersPolicy>;
}

