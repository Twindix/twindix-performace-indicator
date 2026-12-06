import type { Ctx } from "@/interfaces";

export const isAdmin = (ctx: Ctx): boolean => ctx.role === "admin";
