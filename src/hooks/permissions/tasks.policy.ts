// Guide section 5: admins do everything; the assignee works on their own task (ticks requirements, moves it forward).
import type { Ctx, TaskInterface } from "@/interfaces";
import { isAdmin } from "./helpers";

const isAssignee = (task: TaskInterface | null | undefined, ctx: Ctx): boolean =>
    !!task?.assignee?.id && task.assignee.id === ctx.userId;

export const tasksPolicy = {
    view:               (_: Ctx) => true,
    create:             (ctx: Ctx) => isAdmin(ctx),
    delete:             (ctx: Ctx) => isAdmin(ctx),
    moveToSprint:       (ctx: Ctx) => isAdmin(ctx),
    isAssignee:         (ctx: Ctx, task: TaskInterface) => isAssignee(task, ctx),
    toggleRequirement:  (ctx: Ctx, task: TaskInterface) => isAdmin(ctx) || isAssignee(task, ctx),
    manageRequirements: (ctx: Ctx) => isAdmin(ctx),
};
