import type { MemberDashboardInterface, TeamDashboardInterface } from "@/interfaces";

export const dashboardConstants = {
    errors: {
        fetchFailed: "Failed to load dashboard.",
        genericError: "Something went wrong.",
    },
};

/** Metric boxes for the admin (team) dashboard: label, where the number comes from, and its suffix. */
export const TEAM_DASHBOARD_BOXES: { label: string; value: (d: TeamDashboardInterface) => number | null; suffix?: string }[] = [
    { label: "Work in Progress", value: (d) => d.work_in_progress.total },
    { label: "Done This Week", value: (d) => d.done.this_week },
    { label: "Overdue", value: (d) => d.overdue.count },
    { label: "Due Soon", value: (d) => d.overdue.due_soon },
    { label: "Not Done Rate", value: (d) => d.not_done_rate.rate, suffix: "%" },
    { label: "Team Online", value: (d) => d.team_online.online },
];

/** Metric boxes for a member's own dashboard. */
export const MEMBER_DASHBOARD_BOXES: { label: string; value: (d: MemberDashboardInterface) => number | null; suffix?: string }[] = [
    { label: "Open Tasks", value: (d) => d.open_tasks.total },
    { label: "Done This Week", value: (d) => d.done.this_week },
    { label: "Overdue", value: (d) => d.overdue.count },
    { label: "Due Soon", value: (d) => d.due_soon.count },
    { label: "On-Time Rate", value: (d) => d.on_time_rate.rate, suffix: "%" },
    { label: "Avg Cycle Time", value: (d) => d.cycle_time_hours.avg, suffix: "h" },
];
