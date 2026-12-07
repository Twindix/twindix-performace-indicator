import { FINISHED_TASK_STATUSES, TASK_BLOCKED_REASONS, TASK_STATUSES, tasksConstants } from "@/constants/tasks";
import type { TaskInterface, TaskStatus } from "@/interfaces";

/** Label and colour for a task status; unknown or missing statuses fall back to Archive. */
export const getTaskStatusMeta = (status: string | null | undefined) =>
    TASK_STATUSES.find((s) => s.status === status) ?? TASK_STATUSES[0];

export const isTaskFinished = (status: TaskStatus | undefined): boolean => !!status && FINISHED_TASK_STATUSES.includes(status);

/**
 * The status moves this user may make right now, as the backend reports them (`allowed_statuses`):
 * empty unless they are one of the task's assignees, and without ready / in progress while it's blocked.
 */
export const getAllowedStatusMoves = (task: TaskInterface): TaskStatus[] => task.allowed_statuses ?? [];

/** A local "YYYY-MM-DDTHH:mm" from the date-time picker as ISO 8601 in UTC (the backend needs a timezone). */
export const toIsoWithTimezone = (local: string): string | undefined => (local ? new Date(local).toISOString() : undefined);

/** Splits tasks into one group per status, in flow order; every status gets a group, even when empty. */
export const groupTasksByStatus = (tasks: TaskInterface[]) =>
    TASK_STATUSES.map((status) => ({ status, tasks: tasks.filter((task) => getTaskStatusMeta(task.status).status === status.status) }));

/** Why an allowed move can't be made yet (a translation key), or null: `done` needs every requirement ticked. */
export const getStatusMoveBlocker = (task: TaskInterface, to: TaskStatus): string | null =>
    to === "done" && (task.requirements ?? []).some((r) => !r.is_done) ? tasksConstants.messages.requirementsBeforeDone : null;

/** Why the task can't be made ready or started while its project or sprint isn't active (a translation key), or null. */
export const getTaskBlockedMessage = (task: TaskInterface): string | null => {
    if (!task.blocked || (task.status !== "archive" && task.status !== "ready")) return null;
    return task.blocked_reason ? TASK_BLOCKED_REASONS[task.blocked_reason] : tasksConstants.messages.notRunning;
};

/** The statuses a column's tasks can be moved to all at once: every move at least one of them allows, in flow order. */
export const getColumnMoveTargets = (columnTasks: TaskInterface[]): TaskStatus[] => {
    const allowed = new Set(columnTasks.flatMap((task) => task.allowed_statuses ?? []));
    return TASK_STATUSES.map((s) => s.status).filter((s) => allowed.has(s));
};
