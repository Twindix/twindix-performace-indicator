import type { PRESENCE_CONFIG } from "@/constants/auth";
import type { ROLE_TIERS } from "@/constants/permissions";
import type { LucideIcon } from "lucide-react";
import type { BadgeVariant } from "../components";

/* from constants/sidebar.ts */
export interface SidebarItemInterface {
    label: string;
    path: string;
    icon: LucideIcon;
    disabled?: boolean;
    /** Shown to admins only. */
    adminOnly?: boolean;
}

/* from constants/status-badges.ts */
export interface StatusBadgeConfigEntry {
    label: string;
    variant: BadgeVariant;
}

/* from constants/status-badges.ts */
export type StatusBadgeConfig = Record<string, StatusBadgeConfigEntry>;

/* from constants/auth/index.ts */
export type PresenceStatus = keyof typeof PRESENCE_CONFIG;

/* from constants/permissions/index.ts */
export type RoleTier = typeof ROLE_TIERS[number];

/* from constants/tasks/index.ts */

