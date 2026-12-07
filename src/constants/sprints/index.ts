import type { StatusBadgeConfig } from "@/interfaces";

export const sprintsConstants = {
    errors: {
        fetchFailed: "Failed to load sprints.",
        createFailed: "Failed to create sprint.",
        updateFailed: "Failed to update sprint.",
        deleteFailed: "Failed to delete sprint.",
        activateFailed: "Failed to activate sprint.",
        completeFailed: "Failed to complete sprint.",
        membersFetchFailed: "Failed to load the sprint members.",
    },
    messages: {
        createSuccess: "Sprint created successfully.",
        updateSuccess: "Sprint updated successfully.",
        deleteSuccess: "Sprint deleted successfully.",
        activateSuccess: "Sprint activated successfully.",
        completeSuccess: "Sprint completed.",
    },
};

/** Sprint status badges; a sprint with no status counts as planned. */
export const SPRINT_STATUS_BADGES = {
    active: { label: "Active", variant: "success" },
    completed: { label: "Completed", variant: "outline" },
    planned: { label: "Planned", variant: "secondary" },
    on_hold: { label: "On Hold", variant: "warning" },
    archived: { label: "Archived", variant: "outline" },
} satisfies StatusBadgeConfig;
