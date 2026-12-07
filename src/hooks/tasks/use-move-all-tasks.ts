import { toast } from "sonner";

import { tasksConstants } from "@/constants";
import type { MoveAllTasksResultInterface, TaskStatus } from "@/interfaces";
import { tasksService } from "@/services";

import { t, useMutationAction } from "../shared";

/** How many skipped tasks the toast names before "…". */
const SKIPPED_SHOWN = 3;

/** Says how many tasks moved and, for the ones left behind, which and why. */
const reportResult = ({ moved, skipped }: MoveAllTasksResultInterface) => {
    if (moved > 0) toast.success(`${t(tasksConstants.messages.moveAllMoved)}: ${moved}`);
    if (skipped.length === 0) return;
    const lines = skipped.slice(0, SKIPPED_SHOWN).map((s) => `${s.task_number}: ${t(s.message)}`);
    if (skipped.length > SKIPPED_SHOWN) lines.push("…");
    const title = moved > 0 ? `${t(tasksConstants.messages.moveAllSkipped)}: ${skipped.length}` : t(tasksConstants.messages.moveAllNoneMoved);
    toast.warning(title, { description: lines.join("\n") });
};

/**
 * `PATCH /sprints/{id}/tasks/status`: move every task in one board column that the current user may move.
 * Each goes through the usual rules; the rest stay where they are and are reported.
 */
export const useMoveAllTasks = () => {
    const { mutate, isLoading } = useMutationAction(
        async (sprintId: string, from: TaskStatus, to: TaskStatus) => {
            const result = await tasksService.moveAllHandler(sprintId, from, to);
            reportResult(result);
            return result;
        },
        { errorFallback: tasksConstants.errors.moveAllFailed, context: "tasks.moveAll" },
    );
    return { moveAllHandler: mutate, isLoading };
};
