import { toast } from "sonner";

import { AUTH_UNAUTHORIZED_EVENT, SESSION_TIMING } from "@/constants";
import type { AppDispatch } from "@/interfaces";
import { resetAuthState } from "@/lib/api";
import { clearSession, getToken, getTokenExpiry, saveSession } from "@/lib/auth";
import { authService } from "@/services";

import { setAuthLoading, setUser } from "./slices";

let refreshTimer: ReturnType<typeof setTimeout> | null = null;

const msUntilRefresh = (): number | null => {
    const expiresAt = getTokenExpiry();
    if (!expiresAt) return null;
    return Date.parse(expiresAt) - Date.now() - SESSION_TIMING.refreshBeforeExpiryMs;
};

/** Swap the token for a new one (the old one stops working) and plan the next refresh. */
const refreshToken = async () => {
    try {
        const session = await authService.refreshHandler();
        saveSession(session.token, session.expires_at);
        scheduleRefresh();
    } catch {
        // A failed refresh ends the session through the shared 401 handling.
    }
};

/** Refresh shortly before `expires_at` (tokens live 5 hours). */
const scheduleRefresh = () => {
    if (refreshTimer) clearTimeout(refreshTimer);
    const wait = msUntilRefresh();
    if (wait === null) return;
    refreshTimer = setTimeout(refreshToken, Math.max(wait, 0));
};

/** Start a signed-in session after login: keep the token and plan its refresh. */
export const startSession = (token: string, expiresAt: string) => {
    saveSession(token, expiresAt);
    resetAuthState();
    scheduleRefresh();
};

/** Sign out locally: forget the token and stop refreshing it. */
export const endSession = () => {
    if (refreshTimer) clearTimeout(refreshTimer);
    refreshTimer = null;
    clearSession();
};

/**
 * On app load: restore the user from a saved token and plan its refresh. Also logs out whenever
 * the API ends the session (401 UNAUTHENTICATED / 403 ACCOUNT_DEACTIVATED), showing its message.
 */
export const initSession = (dispatch: AppDispatch) => {
    if (getToken()) {
        // A session saved before `expires_at` was stored: refresh now to learn it.
        if (msUntilRefresh() === null) refreshToken();
        else scheduleRefresh();
        authService
            .meHandler()
            .then((user) => dispatch(setUser(user)))
            .catch(() => {
                endSession();
                dispatch(setAuthLoading(false));
            });
    } else {
        dispatch(setAuthLoading(false));
    }

    // Coming back to the tab after a while: refresh if the token is close to expiring.
    window.addEventListener("focus", () => {
        const wait = msUntilRefresh();
        if (getToken() && wait !== null && wait <= 0) refreshToken();
    });

    window.addEventListener(AUTH_UNAUTHORIZED_EVENT, (event) => {
        endSession();
        dispatch(setUser(null));
        const message = (event as CustomEvent<{ message?: string }>).detail?.message;
        if (message) toast.error(message);
    });
};
