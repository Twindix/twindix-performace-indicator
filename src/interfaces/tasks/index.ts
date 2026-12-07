import type { ListParams, Paginated } from "@/interfaces/api";
import type { UserBrief } from "@/interfaces/common";

export type TaskStatus = "archive" | "ready" | "in_progress" | "done" | "not_done";
export type TaskPriorityValue = "low" | "medium" | "high" | "critical";
export type TaskBlockedReason = "project_not_active" | "sprint_not_active";

/** `GET /sprints/{id}/tasks` row. */
export interface TaskSummaryInterface {
    id: string;
    task_number: string;
    title: string;
    status: TaskStatus;
    priority: TaskPriorityValue;
    /** Everyone working on the task; empty when its users were deleted for good. */
    assignees: UserBrief[];
    dead_time_status: "overdue" | "approaching" | null;
    /** True while the task's project or sprint isn't active: it can't move to ready or in progress. */
    blocked?: boolean;
    blocked_reason?: TaskBlockedReason | null;
    /** Where the current user may move the task right now; empty when they can't move it. */
    allowed_statuses?: TaskStatus[];
}

/** `GET /tasks/{id}`: the summary plus every field. List rows only have the summary ones. */
export interface TaskInterface extends TaskSummaryInterface {
    sprint_id?: string;
    description?: string | null;
    type?: string | null;
    estimated_hours?: number | null;
    start_time?: string | null;
    dead_time?: string | null;
    /** First move to in_progress. */
    started_at?: string | null;
    /** When finished; cleared on reopen. */
    completed_at?: string | null;
    requirements?: RequirementInterface[];
    created_at?: string;
    updated_at?: string;
}

/** `GET /tasks/list` (pickers). */
export interface TaskLiteInterface {
    id: string;
    code: string;
    title: string;
}

/** RequirementSummary from lists; `GET /requirements/{id}` adds the rest. */
export interface RequirementInterface {
    id: string;
    content: string;
    is_done: boolean;
    task_id?: string;
    sort_order?: number;
    completed_by?: UserBrief | null;
    completed_at?: string | null;
}

export interface TaskStatsInterface {
    total_tasks: number;
    counts: Record<TaskStatus, number>;
}

/** One entry of `GET /tasks/{id}/history`. `user` is null when the system made the change. */
export interface TaskEventInterface {
    id: number;
    type: "created" | "updated" | "status_changed" | "moved" | "closed";
    reason: "start_time_reached" | "user_deactivated" | "removed_from_project" | "sprint_completed" | null;
    changes: Record<string, { from: unknown; to: unknown }> | null;
    user: UserBrief | null;
    created_at: string;
}

export type TaskListResponseInterface = Paginated<TaskSummaryInterface>;

/** Filters of the task lists (comma-separate several values). */
export interface TaskListParamsInterface extends ListParams {
    status?: string;
    priority?: string;
    assigned_to?: string;
    open?: 0 | 1;
    overdue?: 0 | 1;
    due_soon?: 0 | 1;
}

/** `POST /sprints/{id}/tasks`. Times are ISO 8601 with a timezone. */
export interface CreateTaskPayloadInterface {
    title: string;
    /** 1 to 20 distinct active users. */
    assignee_ids: string[];
    estimated_hours: number;
    description?: string;
    priority?: TaskPriorityValue;
    type?: string;
    start_time?: string;
    dead_time?: string;
    requirements?: string[];
}

/** `PUT /tasks/{id}`: admins any field (`assignee_ids` replaces the whole list); an assignee `start_time` only. */
export type UpdateTaskPayloadInterface = Partial<Omit<CreateTaskPayloadInterface, "requirements">>;

export interface CreateRequirementPayloadInterface {
    content: string;
    sort_order?: number;
}

export interface UpdateRequirementPayloadInterface {
    content?: string;
    sort_order?: number;
}

/** `PATCH /sprints/{id}/tasks/status`: tasks that moved, and the ones left where they were and why. */
export interface MoveAllTasksResultInterface {
    moved: number;
    moved_ids: string[];
    skipped: { task_id: string; task_number: string; error_code: string; message: string }[];
}
