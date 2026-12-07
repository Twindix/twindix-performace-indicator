import type { PresenceStatus } from "@/interfaces";
export const authConstants = {
    messages: {
        resetLinkSent: "If this email has an account, a reset link is on its way.",
        passwordReset: "Your password was changed. Sign in with the new one.",
        passwordChanged: "Password changed. Your other devices were signed out.",
    },
    /** Shown in the demo credentials box on the login page. */
    demoPassword: "password",
    errors: {
        loginFailed: "Login failed. Please try again.",
        updateMeFailed: "Failed to update your profile.",
        forgotFailed: "Could not send the reset link.",
        resetFailed: "Could not reset the password.",
        changePasswordFailed: "Could not change the password.",
    },
};

/** Window event fired when the API says the session has expired. */
export const AUTH_UNAUTHORIZED_EVENT = "auth:unauthorized";

/** Presence states shown in the topbar: label and dot colour. */
export const PRESENCE_CONFIG = {
    active: { label: "Active", dot: "bg-success" },
    offline: { label: "Offline", dot: "bg-text-muted" },
} as const;
export const PRESENCE_STATUSES = Object.keys(PRESENCE_CONFIG) as PresenceStatus[];

/** Token timing (guide section 3): refresh this long before `expires_at`, send a heartbeat this often. */
export const SESSION_TIMING = {
    refreshBeforeExpiryMs: 10 * 60 * 1000,
    heartbeatIntervalMs: 90 * 1000,
} as const;

/** Subtitle under the brand on each signed-out page (translation keys), keyed by route. */
export const AUTH_PAGE_SUBTITLES: Record<string, string> = {
    "/login": "Sign in to your account",
    "/forgot-password": "Reset your password",
    "/reset-password": "Choose a new password",
};
