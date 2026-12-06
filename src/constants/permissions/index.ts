import type { RoleTier } from "@/interfaces";
export const ROLE_TIERS = ["admin", "member"] as const;
export const ROLE_TIER_LABELS: Record<RoleTier, string> = {
    admin: "Admin",
    member: "Member",
};

/** Maps the role sent by the API onto the two roles the app knows. Anything that is not admin is a member. */
export const toRoleTier = (role: string | null | undefined): RoleTier => (role === "admin" ? "admin" : "member");

/** Roles an actor may give when creating a user: admins can create admins and members; members create no one. */
export const assignableRolesFor = (actor: RoleTier): readonly RoleTier[] => (actor === "admin" ? ROLE_TIERS : []);
