import { ROLE_TIERS, ROLE_TIER_LABELS } from "../permissions";
import type { RoleTier } from "@/interfaces";

export const usersConstants = {
    defaultPerPage: 20,
    roleTiers: ROLE_TIERS,
    roleTierLabels: ROLE_TIER_LABELS,
    errors: {
        fetchFailed: "Failed to load users.",
        detailFetchFailed: "Failed to load user.",
        createFailed: "Failed to create user.",
        updateFailed: "Failed to update user.",
        deleteFailed: "Failed to delete user.",
        activateFailed: "Failed to activate user.",
        deactivateFailed: "Failed to deactivate user.",
        roleFailed: "Failed to change the role.",
    },
    messages: {
        activateSuccess: "User activated",
        deactivateSuccess: "User deactivated",
        roleSuccess: "Role changed.",
        createSuccess: "User created.",
        updateSuccess: "User updated.",
        deleteSuccess: "User deleted.",
    },
} as const;

/** The add-user form when it opens. */
export const EMPTY_USER_FORM = {
    full_name: "",
    email: "",
    password: "",
    role_label: "",
    role_tier: "member" as RoleTier,
    avatar_initials: "",
};
