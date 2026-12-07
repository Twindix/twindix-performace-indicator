import { useState } from "react";

import { ALL_FILTER, ANALYSIS_DEFAULT_RANGE_DAYS } from "@/constants";
import type { AnalysisBySection, AnalysisFiltersInterface, AnalysisSection } from "@/interfaces";
import { analysisService } from "@/services";
import { toIsoDate } from "@/utils";

import { usePermissions } from "../permissions";
import { useProjectSprints } from "../projects/use-project-sprints";
import { useProjectsListLite } from "../projects/use-projects-list-lite";
import { useQueryAction, useTabs } from "../shared";
import { useUsersListLite } from "../users/use-users-list-lite";

const daysAgo = (days: number) => toIsoDate(new Date(Date.now() - days * 24 * 60 * 60 * 1000));

/**
 * The admin analysis page: one tab per `GET /analytics/{section}`, sharing the date range and
 * the project / sprint / person filters. Only the open tab is loaded.
 */
export const useAnalysisPage = () => {
    const isAdmin = usePermissions().role === "admin";
    const tabs = useTabs<AnalysisSection>("delivery");
    const [from, setFrom] = useState(() => daysAgo(ANALYSIS_DEFAULT_RANGE_DAYS));
    const [to, setTo] = useState(() => toIsoDate(new Date()));
    const [projectId, setProjectIdState] = useState(ALL_FILTER);
    const [sprintId, setSprintId] = useState(ALL_FILTER);
    const [userId, setUserId] = useState(ALL_FILTER);

    const { projects } = useProjectsListLite();
    const { sprints } = useProjectSprints(projectId === ALL_FILTER ? "" : projectId);
    const { users } = useUsersListLite();

    // A sprint belongs to one project: changing the project clears the sprint.
    const setProjectId = (id: string) => { setProjectIdState(id); setSprintId(ALL_FILTER); };

    const filters: AnalysisFiltersInterface = {
        from: from || undefined,
        to: to || undefined,
        project_id: projectId === ALL_FILTER ? undefined : projectId,
        sprint_id: sprintId === ALL_FILTER ? undefined : sprintId,
        user_id: userId === ALL_FILTER ? undefined : userId,
    };

    const section = tabs.active;
    const { data, isLoading, isError, refetch } = useQueryAction<AnalysisBySection[AnalysisSection]>(
        () => analysisService.sectionHandler(section, filters),
        [section, filters.from, filters.to, filters.project_id, filters.sprint_id, filters.user_id],
        { enabled: isAdmin, context: `analytics.${section}` },
    );

    return {
        isAdmin,
        section,
        setSection: tabs.setActive,
        // Only show data that belongs to the open tab (the previous tab's answer may still be in memory).
        data: data?.section === section ? data : null,
        isLoading,
        isError,
        refetch,
        from, setFrom,
        to, setTo,
        projectId, setProjectId,
        sprintId, setSprintId,
        userId, setUserId,
        projectOptions: projects.map((p) => ({ value: p.id, label: p.name })),
        sprintOptions: sprints.map((s) => ({ value: s.id, label: s.name })),
        userOptions: users.map((u) => ({ value: u.id, label: u.full_name })),
    };
};
