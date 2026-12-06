import type { Ctx } from "@/interfaces";
import { isAdmin } from "./helpers";

export const sprintsPolicy = {
    view:     (_: Ctx) => true,
    create:   (ctx: Ctx) => isAdmin(ctx),
    edit:     (ctx: Ctx) => isAdmin(ctx),
    activate: (ctx: Ctx) => isAdmin(ctx),
    delete:   (ctx: Ctx) => isAdmin(ctx),
    complete: (ctx: Ctx) => isAdmin(ctx),
};
