// Guide section 5: admins do everything; a task's assignees work on it (tick requirements, move it forward).
import type { Ctx, TaskInterface } from "@/interfaces";
import { isAdmin } from "./helpers";

const isAssignee = (task: TaskInterface | null | undefined, ctx: Ctx): boolean =>
    !!task && (task.assignees ?? []).some((a) => a.id === ctx.userId);

export const tasksPolicy = {
    view:               (_: Ctx) => true,
    create:             (ctx: Ctx) => isAdmin(ctx),
    delete:             (ctx: Ctx) => isAdmin(ctx),
    moveToSprint:       (ctx: Ctx) => isAdmin(ctx),
    isAssignee:         (ctx: Ctx, task: TaskInterface) => isAssignee(task, ctx),
    toggleRequirement:  (ctx: Ctx, task: TaskInterface) => isAdmin(ctx) || isAssignee(task, ctx),
    manageRequirements: (ctx: Ctx) => isAdmin(ctx),
};
