const PREFIX = "twindix_perf_";

/** localStorage keys used by the app. */
export const storageKeys = {
    authUser: `${PREFIX}auth_user`,
    theme: `${PREFIX}theme`,
    activeProjectId: `${PREFIX}active_project_id`,
    activeSprintId: `${PREFIX}active_sprint_id`,
    settings: `${PREFIX}settings`,
} as const;
