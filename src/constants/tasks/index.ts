import { Archive, CheckCheck, CircleDot, Play, XCircle, type LucideIcon } from "lucide-react";

import { TaskPriority } from "@/enums";
import type { AddTaskFormState, TaskBlockedReason, TaskStatus } from "@/interfaces";

/** Task statuses in flow order (guide section 5). */
export const TASK_STATUSES = [
    { status: "archive", label: "Archive", color: "bg-text-muted" },
    { status: "ready", label: "Ready", color: "bg-primary" },
    { status: "in_progress", label: "In Progress", color: "bg-warning" },
    { status: "done", label: "Done", color: "bg-success" },
    { status: "not_done", label: "Not Done", color: "bg-error" },
] as const;

/** Allowed status moves. `forward` moves are open to a task's assignees; `back` moves (and reopening) need an assigned admin. */
export const TASK_STATUS_MOVES: Record<TaskStatus, { forward: TaskStatus[]; back: TaskStatus[] }> = {
    archive: { forward: ["ready"], back: [] },
    ready: { forward: ["in_progress"], back: ["archive"] },
    in_progress: { forward: ["done", "not_done"], back: ["ready"] },
    done: { forward: [], back: ["in_progress"] },
    not_done: { forward: [], back: ["in_progress"] },
};

/** Finished tasks: their requirements are frozen until reopened. */
export const FINISHED_TASK_STATUSES: TaskStatus[] = ["done", "not_done"];

/** Task priorities in order, with the colour used in the add-task picker. */
export const TASK_PRIORITY_OPTIONS = [
    { value: TaskPriority.Low, label: "Low", color: "text-blue-500" },
    { value: TaskPriority.Medium, label: "Medium", color: "text-yellow-500" },
    { value: TaskPriority.High, label: "High", color: "text-orange-500" },
    { value: TaskPriority.Critical, label: "Critical", color: "text-red-500" },
] as const;

export const TASK_STATUS_FILTER_OPTIONS = TASK_STATUSES.map(({ status, label }) => ({ value: status, label }));
export const TASK_PRIORITY_FILTER_OPTIONS = TASK_PRIORITY_OPTIONS.map(({ value, label }) => ({ value, label }));

/** Filters on the Tasks page (each "all" by default). */
/** The backend accepts 1 to this many assignees per task. */
export const MAX_TASK_ASSIGNEES = 20;

export const TASK_FILTER_KEYS = ["status", "priority", "assigned_to"] as const;
export const TASK_PRIORITY_VARIANT: Record<string, "error" | "warning" | "default" | "secondary"> = {
    [TaskPriority.Critical]: "error",
    [TaskPriority.High]: "warning",
    [TaskPriority.Medium]: "default",
    [TaskPriority.Low]: "secondary",
};

export const tasksConstants = {
    errors: {
        fetchFailed: "Failed to load tasks.",
        createFailed: "Failed to create task.",
        updateFailed: "Failed to update task.",
        deleteFailed: "Failed to delete task.",
        createRequirementsFailed: "Task created, but some requirements failed to save.",
        moveFailed: "Failed to move the task.",
        moveAllFailed: "Failed to move the tasks.",
        historyFailed: "Failed to load the task history.",
    },
    messages: {
        createSuccess: "Task created.",
        updateSuccess: "Task updated.",
        deleteSuccess: "Task deleted.",
        movedSuccess: "Task moved to the other sprint.",
        moveAllMoved: "Tasks moved",
        moveAllNoneMoved: "No tasks could be moved",
        moveAllSkipped: "Left where they were",
        requirementsBeforeDone: "Tick every requirement before marking the task done.",
        notRunning: "A task moves to ready or in progress only while its project and its sprint are both active.",
    },
};

/** The add-task form when it opens. */
export const EMPTY_ADD_TASK_FORM: AddTaskFormState = {
    title: "",
    description: "",
    assigneeIds: [],
    priority: TaskPriority.Medium,
    estimatedHours: 0,
    requirements: [],
    startTime: "",
    deadline: "",
};

/** History entry types and system reasons, as shown in the task history (translation keys). */
export const TASK_EVENT_LABELS: Record<string, string> = {
    created: "Created",
    updated: "Updated",
    status_changed: "Status changed",
    moved: "Moved to another sprint",
    closed: "Closed",
};

export const TASK_EVENT_REASONS: Record<string, string> = {
    start_time_reached: "Start time reached",
    user_deactivated: "Assignee deactivated",
    user_deleted: "Assignee deleted",
    removed_from_project: "Assignee removed from project",
    sprint_completed: "Sprint completed",
};

/** Why a task is blocked (`blocked_reason`), as shown under its status buttons (translation keys). */
export const TASK_BLOCKED_REASONS: Record<TaskBlockedReason, string> = {
    project_not_active: "Activate the project before starting work on its tasks.",
    sprint_not_active: "Activate the sprint before starting work on its tasks.",
};

/** The icon for moving tasks to each status (the board's "move all" buttons). */
export const TASK_STATUS_ICONS: Record<TaskStatus, LucideIcon> = {
    archive: Archive,
    ready: CircleDot,
    in_progress: Play,
    done: CheckCheck,
    not_done: XCircle,
};
