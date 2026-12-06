import type { RoleTier } from "@/interfaces";

export interface UserSettingsInterface {
    dark_mode: boolean | null;
    compact_view: boolean | null;
    language: string | null;
    date_format: string | null;
}


/** Another user inside an object (assignee, creator…), or null. */
export interface UserBrief {
    id: string;
    full_name: string;
    avatar_initials: string;
}

/** A user as `GET /users/{id}`, `GET /auth/me` and login return it. Email, account status, last seen and settings are
 *  sent only to admins or the user themself, so they are optional. */
export interface UserInterface extends UserBrief {
    email?: string;
    role_tier: RoleTier;
    role_label: string | null;
    account_status?: string;
    presence_status: string | null;
    last_seen_at?: string | null;
    settings?: UserSettingsInterface;
    projects_count?: number;
    created_at?: string;
    updated_at?: string;
}

