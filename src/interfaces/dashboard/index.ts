import type { UserBrief } from "@/interfaces/common";
import type { TaskStatus } from "@/interfaces/tasks";

/** A task inside dashboard lists. */
export interface TaskBriefInterface {
    id: string;
    task_number: string;
    title: string;
    status: TaskStatus;
    dead_time: string | null;
}

export interface SprintProgressInterface {
    sprint: { id: string; name: string; status: string; project_id: string; start_date: string; end_date: string };
    tasks_total: number;
    tasks_done: number;
    points_total: number;
    points_done: number;
    percent_done: number;
    time_elapsed_percent: number;
    days_left: number;
    at_risk: boolean;
}

interface WeekCountsInterface {
    this_week: number;
    previous_week: number;
}

/** `GET /analytics/dashboard` for admins. */
export interface TeamDashboardInterface {
    scope: "team";
    work_in_progress: { total: number; archive: number; ready: number; in_progress: number };
    done: WeekCountsInterface;
    overdue: { count: number; due_soon: number };
    active_sprints: SprintProgressInterface[];
    not_done_rate: { days: number; finished: number; not_done: number; rate: number | null };
    most_overdue_people: { user: UserBrief; overdue: number }[];
    team_online: { online: number; total: number };
}

/** `GET /analytics/dashboard` for members: their own tasks only. */
export interface MemberDashboardInterface {
    scope: "me";
    open_tasks: { total: number; archive: number; ready: number; in_progress: number };
    next_due: TaskBriefInterface | null;
    overdue: { count: number; tasks: TaskBriefInterface[] };
    due_soon: { count: number; tasks: TaskBriefInterface[] };
    done: WeekCountsInterface;
    on_time_rate: { days: number; finished_with_dead_time: number; on_time: number; rate: number | null };
    cycle_time_hours: { days: number; count: number; avg: number | null; median: number | null };
    sprint_progress: SprintProgressInterface[];
    requirements_ticked_this_week: number;
}

export type DashboardInterface = TeamDashboardInterface | MemberDashboardInterface;
