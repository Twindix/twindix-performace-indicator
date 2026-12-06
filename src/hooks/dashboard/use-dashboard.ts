import { dashboardConstants, MEMBER_DASHBOARD_BOXES, TEAM_DASHBOARD_BOXES } from "@/constants";
import type { DashboardInterface } from "@/interfaces";
import { dashboardService } from "@/services";

import { useQueryAction } from "../shared";

/** `GET /analytics/dashboard`: the team for admins, the member's own numbers for members (`scope`). */
export const useDashboard = () => {
    const { data, isLoading, isError, refetch } = useQueryAction<DashboardInterface>(
        () => dashboardService.getHandler(),
        [],
        { errorFallback: dashboardConstants.errors.fetchFailed, context: "dashboard" },
    );

    const isTeam = data?.scope === "team";
    const boxes = !data
        ? []
        : data.scope === "team"
            ? TEAM_DASHBOARD_BOXES.map((b) => ({ label: b.label, suffix: b.suffix, value: b.value(data) }))
            : MEMBER_DASHBOARD_BOXES.map((b) => ({ label: b.label, suffix: b.suffix, value: b.value(data) }));
    const sprints = !data ? [] : data.scope === "team" ? data.active_sprints : data.sprint_progress;

    return { data, isTeam, boxes, sprints, mainSprint: sprints[0] ?? null, isLoading, isError, refetch };
};
