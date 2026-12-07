import type { UserBrief } from "@/interfaces/common";
import type { SprintProgressInterface, TaskBriefInterface } from "@/interfaces/dashboard";

export type AnalysisSection = "delivery" | "flow" | "deadlines" | "estimation" | "quality" | "people" | "health";

/** Filters shared by every section (comma-separated ids). Dates are YYYY-MM-DD; default the last 90 days, at most 366. */
export interface AnalysisFiltersInterface {
    from?: string;
    to?: string;
    project_id?: string;
    sprint_id?: string;
    user_id?: string;
}

export interface NamedRefInterface {
    id: string;
    name: string;
}

/** `{ count, avg, median }` in hours; avg/median are null when there's nothing to measure. */
export interface StatsInterface {
    count: number;
    avg: number | null;
    median: number | null;
}

interface SectionBase<S extends AnalysisSection> {
    section: S;
    filters: AnalysisFiltersInterface;
}

export interface DeliveryAnalysisInterface extends SectionBase<"delivery"> {
    velocity: { sprint: NamedRefInterface; tasks_total: number; tasks_done: number; tasks_not_done: number; tasks_open: number; carried_over: number; points_total: number; points_done: number }[];
    throughput: { week_start: string; tasks_done: number; points_done: number }[];
    burndown: { sprint: NamedRefInterface; unit: "story_points" | "tasks"; total: number; days: { date: string; remaining: number; ideal: number }[] } | null;
}

export interface FlowAnalysisInterface extends SectionBase<"flow"> {
    cycle_time_hours: { overall: StatsInterface; by_priority: Record<string, StatsInterface>; by_type: Record<string, StatsInterface>; by_member: ({ user: UserBrief } & StatsInterface)[] };
    lead_time_hours: { overall: StatsInterface; by_priority: Record<string, StatsInterface> };
    time_in_status_hours: Record<string, { tasks: number; avg: number | null; median: number | null }>;
    aging: { task: TaskBriefInterface; assignee: UserBrief | null; in_status_since: string; hours_in_status: number }[];
}

export interface OnTimeInterface {
    finished: number;
    on_time: number;
    late: number;
    rate: number | null;
}

export interface DeadlinesAnalysisInterface extends SectionBase<"deadlines"> {
    on_time: { overall: OnTimeInterface; by_member: ({ user: UserBrief } & OnTimeInterface)[]; by_project: ({ project: NamedRefInterface } & OnTimeInterface)[] };
    lateness_hours: StatsInterface;
    weekly: { week_start: string; on_time: number; late: number }[];
    overdue_now: { count: number; by_project: { project: NamedRefInterface; count: number }[]; tasks: { task: TaskBriefInterface; assignee: UserBrief | null; hours_overdue: number }[] };
}

export interface EstimationRowInterface {
    tasks: number;
    avg_estimated_hours: number | null;
    avg_actual_hours: number | null;
    /** actual ÷ estimated: above 1 means the work took longer than planned. */
    accuracy: number | null;
}

export interface EstimationAnalysisInterface extends SectionBase<"estimation"> {
    overall: EstimationRowInterface;
    by_member: ({ user: UserBrief } & EstimationRowInterface)[];
    by_type: Record<string, EstimationRowInterface>;
    story_points_vs_cycle_time: { story_points: number; tasks: number; avg_cycle_hours: number | null }[];
}

export interface QualityAnalysisInterface extends SectionBase<"quality"> {
    finished: number;
    not_done: { count: number; rate: number | null };
    reopened: { moves: number; tasks: number; rate: number | null };
    sent_back_to_ready: number;
    closed_by_system: Record<string, number>;
    open_task_checklists: { tasks_with_checklist: number; avg_items: number | null; ticked_rate: number | null };
}

export interface PeopleAnalysisInterface extends SectionBase<"people"> {
    people: {
        user: UserBrief;
        role_tier: string;
        done: number;
        not_done: number;
        on_time_rate: number | null;
        cycle_time_hours: StatsInterface;
        reopen_rate: number | null;
        activity: { status_changes: number; status_changes_per_day: number; presence_status: string | null; last_seen_at: string | null };
    }[];
}

export interface HealthAnalysisInterface extends SectionBase<"health"> {
    sprints: (SprintProgressInterface & { carried_in: number; overdue_tasks: number })[];
    projects: {
        project: NamedRefInterface;
        members: number;
        active_sprint: NamedRefInterface | null;
        open_tasks: number;
        overdue_tasks: number;
        points_done_recent: number;
        points_done_before: number;
        trend: 1 | 0 | -1;
        trend_weeks: number;
    }[];
    distribution: { by_status: Record<string, number>; by_priority: Record<string, number>; by_type: Record<string, number> };
}

export interface AnalysisBySection {
    delivery: DeliveryAnalysisInterface;
    flow: FlowAnalysisInterface;
    deadlines: DeadlinesAnalysisInterface;
    estimation: EstimationAnalysisInterface;
    quality: QualityAnalysisInterface;
    people: PeopleAnalysisInterface;
    health: HealthAnalysisInterface;
}
