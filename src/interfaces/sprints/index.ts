import type { UserBrief } from "@/interfaces/common";
export type SprintStatus = "planned" | "active" | "on_hold" | "completed" | "archived";

export interface SprintTaskSummaryInterface {
    total_tasks: number;
    completed_tasks: number;
    total_estimated_hours: number;
}

/** `GET /sprints` row; `GET /sprints/{id}` adds `project_id`, `task_summary` and timestamps. */
export interface SprintInterface {
    id: string;
    name: string;
    status: SprintStatus;
    start_date: string;
    end_date: string;
    project_id?: string;
    task_summary?: SprintTaskSummaryInterface;
    created_at?: string;
    updated_at?: string;
}

export interface CreateSprintPayloadInterface {
    name: string;
    start_date: string;
    end_date: string;
    status?: SprintStatus;
}

export type UpdateSprintPayloadInterface = Partial<CreateSprintPayloadInterface>;

/** `PATCH /sprints/{id}/complete`: optionally carry unfinished tasks to another open sprint. */
export interface CompleteSprintPayloadInterface {
    carry_over_to?: string;
}

export interface CompleteSprintResultInterface {
    sprint: SprintInterface;
    carried_over: number;
    closed: number;
}

/** `GET /sprints/{id}/members`: someone with at least one task in the sprint, and their counts there. */
export interface SprintMemberInterface {
    user: UserBrief;
    tasks_total: number;
    tasks_open: number;
    tasks_done: number;
    tasks_not_done: number;
}
