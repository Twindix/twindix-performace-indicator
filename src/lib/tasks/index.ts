import { FINISHED_TASK_STATUSES, TASK_BLOCKED_REASONS, TASK_STATUS_MOVES, TASK_STATUSES, tasksConstants } from "@/constants/tasks";
import type { TaskInterface, TaskStatus } from "@/interfaces";

/** Label and colour for a task status; unknown or missing statuses fall back to Archive. */
export const getTaskStatusMeta = (status: string | null | undefined) =>
    TASK_STATUSES.find((s) => s.status === status) ?? TASK_STATUSES[0];

export const isTaskFinished = (status: TaskStatus | undefined): boolean => !!status && FINISHED_TASK_STATUSES.includes(status);

/** Whether a scheduled task's `start_time` is still in the future. */
export const isTaskNotStartedYet = (task: Pick<TaskInterface, "start_time">): boolean =>
    !!task.start_time && Date.parse(task.start_time) > Date.now();

/**
 * The status moves this user may make (guide section 5): admins any allowed move, the assignee
 * forward only. Only the assignee can start a ready task (`in_progress`) or finish it as `done`, admins
 * included (403 NOT_YOUR_TASK); reopening a finished task stays admin-only,
 * and an assignee can't make a scheduled task ready before its start time. The backend still enforces all of this.
 */
export const getAllowedStatusMoves = (task: TaskInterface, { isAdmin, isAssignee }: { isAdmin: boolean; isAssignee: boolean }): TaskStatus[] => {
    const moves = TASK_STATUS_MOVES[task.status];
    if (!moves) return [];
    const allowed = isAdmin ? [...moves.forward, ...moves.back] : isAssignee ? moves.forward : [];
    return allowed.filter((to) => {
        if (to === "done" && !isAssignee) return false;
        if (to === "in_progress" && task.status === "ready" && !isAssignee) return false;
        if (to === "ready" && !isAdmin && isTaskNotStartedYet(task)) return false;
        return true;
    });
};

/** A local "YYYY-MM-DDTHH:mm" from the date-time picker as ISO 8601 in UTC (the backend needs a timezone). */
export const toIsoWithTimezone = (local: string): string | undefined => (local ? new Date(local).toISOString() : undefined);

/** Splits tasks into one group per status, in flow order; every status gets a group, even when empty. */
export const groupTasksByStatus = (tasks: TaskInterface[]) =>
    TASK_STATUSES.map((status) => ({ status, tasks: tasks.filter((task) => getTaskStatusMeta(task.status).status === status.status) }));

/**
 * Why a move can't be made yet (a translation key), or null. The backend marks a task `blocked` while its
 * project or sprint isn't active, and it can't be made ready or started; `done` needs every requirement ticked, for admins too.
 */
export const getStatusMoveBlocker = (task: TaskInterface, to: TaskStatus): string | null => {
    if ((to === "ready" || to === "in_progress") && task.blocked) return task.blocked_reason ? TASK_BLOCKED_REASONS[task.blocked_reason] : tasksConstants.messages.notRunning;
    if (to === "done" && (task.requirements ?? []).some((r) => !r.is_done)) return tasksConstants.messages.requirementsBeforeDone;
    return null;
};
