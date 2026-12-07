import type { Ctx } from "@/interfaces";
import { isAdmin } from "./helpers";

export const projectsPolicy = {
    view:   (_: Ctx) => true,
    create: (ctx: Ctx) => isAdmin(ctx),
    edit:   (ctx: Ctx) => isAdmin(ctx),
    delete: (ctx: Ctx) => isAdmin(ctx),
    restore: (ctx: Ctx) => isAdmin(ctx),
    manageMembers: (ctx: Ctx) => isAdmin(ctx),
};
