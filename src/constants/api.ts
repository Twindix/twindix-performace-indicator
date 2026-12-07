/** Stable `error_code` values from the backend (guide section 8). Logic is written against these, never against `message`. */
export const API_ERROR_CODES = {
    validationFailed: "VALIDATION_FAILED",
    unauthenticated: "UNAUTHENTICATED",
    forbidden: "FORBIDDEN",
    notFound: "NOT_FOUND",
    tooManyRequests: "TOO_MANY_REQUESTS",
    timeout: "TIMEOUT",
    serverError: "SERVER_ERROR",
    confirmationRequired: "CONFIRMATION_REQUIRED",
    onHold: "ON_HOLD",
    completed: "COMPLETED",
    invalidCredentials: "INVALID_CREDENTIALS",
    accountDeactivated: "ACCOUNT_DEACTIVATED",
    invalidResetToken: "INVALID_RESET_TOKEN",
    wrongPassword: "WRONG_PASSWORD",
    concurrentStatusChange: "CONCURRENT_STATUS_CHANGE",
} as const;

/** Codes that end the session: clear the token and go to login. */
export const SESSION_ENDING_CODES: readonly string[] = [API_ERROR_CODES.unauthenticated, API_ERROR_CODES.accountDeactivated];

/** Set by the client on network failures (no response from the server). */
export const NETWORK_ERROR_CODE = "NETWORK_ERROR";

/** Set when the user cancels a CONFIRMATION_REQUIRED warning. */
export const CONFIRMATION_DECLINED_CODE = "CONFIRMATION_DECLINED";

/** Largest page the backend accepts; used where a screen needs "everything" (pickers). */
export const MAX_PER_PAGE = 100;

/** Keys of the shared lookup lists (pickers). Changes that affect a list invalidate its key. */
export const LOOKUP_CACHE_KEYS = {
    usersLite: "users.lite",
    projectsLite: "projects.lite",
} as const;
