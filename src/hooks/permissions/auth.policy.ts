import type { Ctx } from "@/interfaces";

export const authPolicy = {
    view:         (_: Ctx) => true,
    editProfile:  (_: Ctx) => true,
    editSettings: (_: Ctx) => true,
};
