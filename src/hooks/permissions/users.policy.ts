import type { Ctx, RoleTier } from "@/interfaces";
import { assignableRolesFor } from "@/constants/permissions";

import { isAdmin } from "./helpers";

export const usersPolicy = {
    view:          (_: Ctx) => true,
    create:        (ctx: Ctx) => isAdmin(ctx),
    edit:          (ctx: Ctx) => isAdmin(ctx),
    deactivate:    (ctx: Ctx) => isAdmin(ctx),
    delete:        (ctx: Ctx) => isAdmin(ctx),
    changeRole:    (ctx: Ctx) => isAdmin(ctx),
    canAssignRole: (ctx: Ctx, target: RoleTier) => assignableRolesFor(ctx.role).includes(target),
};
