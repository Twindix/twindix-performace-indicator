import type { RoleTier } from "@/interfaces";
import type { ListParams } from "@/interfaces/api";
import type { UserBrief } from "@/interfaces/common";

/** `GET /users` row. Email and account status are absent for members looking at other users. */
export interface UserSummaryInterface extends UserBrief {
    email?: string;
    role_tier: RoleTier;
    account_status?: string;
    projects_count?: number;
}

/** Filters of `GET /users` (comma-separate several values). */
export interface UserListParamsInterface extends ListParams {
    role?: string;
    status?: string;
    presence?: string;
    project_id?: string;
    sort_by?: "full_name" | "role_tier" | "last_seen_at" | "created_at" | "email" | "account_status";
}

/** `GET /users/list` (pickers): active users only. */
export type UserLiteInterface = UserBrief;

export interface CreateUserPayloadInterface {
    full_name: string;
    email: string;
    password: string;
    role_tier: RoleTier;
    role_label?: string;
    avatar_initials?: string;
}

/** `PUT /users/{id}`: profile fields only (role and activation have their own endpoints). */
export interface UpdateUserPayloadInterface {
    full_name?: string;
    email?: string;
    role_label?: string;
    avatar_initials?: string;
}

/** `DELETE /users/{id}` (deactivate) result. */
export interface DeactivateUserResultInterface {
    closed_tasks: number;
    removed_from_projects: number;
}

/** `DELETE /users/{id}/permanent`: what happened to the erased user's work. */
export interface PermanentDeleteUserResultInterface {
    closed_tasks: number;
    unassigned_tasks: number;
    removed_from_projects: number;
}

