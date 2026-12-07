import type { StatusBadgeConfig } from "@/interfaces";

export const projectsConstants = {
    errors: {
        fetchFailed: "Failed to load projects.",
        detailFetchFailed: "Failed to load project.",
        createFailed: "Failed to create project.",
        updateFailed: "Failed to update project.",
        deleteFailed: "Failed to delete project.",
        restoreFailed: "Failed to restore project.",
        membersFetchFailed: "Failed to load the project members.",
        addMemberFailed: "Failed to add the member.",
        removeMemberFailed: "Failed to remove the member.",
    },
    messages: {
        createSuccess: "Project created.",
        updateSuccess: "Project updated.",
        deleteSuccess: "Project deleted.",
        restoreSuccess: "Project restored.",
        addMemberSuccess: "Member added.",
        removeMemberSuccess: "Member removed.",
    },
};

/** Project statuses in menu order, with their badge label and colour. */
export const PROJECT_STATUS_BADGES = {
    active: { label: "Active", variant: "success" },
    planning: { label: "Planning", variant: "default" },
    on_hold: { label: "On Hold", variant: "warning" },
    completed: { label: "Completed", variant: "secondary" },
    archived: { label: "Archived", variant: "outline" },
} satisfies StatusBadgeConfig;

export const PROJECT_STATUSES = Object.keys(PROJECT_STATUS_BADGES) as (keyof typeof PROJECT_STATUS_BADGES)[];

/** Shared cache of a project's sprints: key prefix and how long an entry stays fresh. */
export const PROJECT_SPRINTS_CACHE = { keyPrefix: "projects.sprints:", ttlMs: 60_000 } as const;

/** Project or sprint statuses in which members can only view (403 ON_HOLD / COMPLETED). */
export const READ_ONLY_STATUSES: readonly string[] = ["on_hold", "completed"];
