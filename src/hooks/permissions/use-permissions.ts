import { useMemo } from "react";

import { toRoleTier } from "@/constants/permissions";
import { useAuth } from "../auth";

import { authPolicy } from "./auth.policy";
import type { BoundModule, Ctx, Module, Permissions } from "@/interfaces";
import { projectsPolicy } from "./projects.policy";
import { sprintsPolicy } from "./sprints.policy";
import { tasksPolicy } from "./tasks.policy";
import { usersPolicy } from "./users.policy";

const bindModule = <M extends Module>(mod: M, ctx: Ctx | null): BoundModule<M> => {
    const out = {} as BoundModule<M>;
    for (const key in mod) {
        const fn = mod[key];
        (out as Record<string, (...a: unknown[]) => boolean>)[key] = (...args: unknown[]) =>
            ctx ? fn(ctx, ...args) : false;
    }
    return out;
};

export const usePermissions = (): Permissions => {
    const { user } = useAuth();

    return useMemo<Permissions>(() => {
        const ctx: Ctx | null = user ? { role: toRoleTier(user.role_tier), userId: user.id } : null;
        return {
            role: ctx?.role ?? null,
            userId: ctx?.userId ?? null,
            auth: bindModule(authPolicy as unknown as Module, ctx) as BoundModule<typeof authPolicy>,
            sprints: bindModule(sprintsPolicy as unknown as Module, ctx) as BoundModule<typeof sprintsPolicy>,
            projects: bindModule(projectsPolicy as unknown as Module, ctx) as BoundModule<typeof projectsPolicy>,
            tasks: bindModule(tasksPolicy as unknown as Module, ctx) as BoundModule<typeof tasksPolicy>,
            users: bindModule(usersPolicy as unknown as Module, ctx) as BoundModule<typeof usersPolicy>,
        };
    }, [user?.id, user?.role_tier]);
};
