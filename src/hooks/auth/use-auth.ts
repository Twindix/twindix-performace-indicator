import { useCallback } from "react";

import { authConstants } from "@/constants";
import type { LoginOptions, UserInterface } from "@/interfaces";
import { runAction } from "@/lib/api";
import { authService } from "@/services";
import { endSession, setUser, startSession, updateUser, useAppDispatch, useAppSelector } from "@/store";

export const useAuth = () => {
    const dispatch = useAppDispatch();
    const user = useAppSelector((state) => state.auth.user);
    const isLoading = useAppSelector((state) => state.auth.isLoading);

    /** Sign in; throws so the login form can show the backend's message. */
    const onLogin = useCallback(async (email: string, password: string, options: LoginOptions = {}): Promise<void> => {
        await runAction(
            async () => {
                const { token, expires_at, user: signedIn } = await authService.loginHandler(email, password);
                startSession(token, expires_at);
                dispatch(setUser(signedIn));
            },
            { errorFallback: authConstants.errors.loginFailed, onFieldErrors: options.onFieldErrors, rethrow: true, silent: true, context: "auth.login" },
        );
    }, [dispatch]);

    const onLogout = useCallback(async (): Promise<void> => {
        try {
            await runAction(() => authService.logoutHandler(), { silent: true, context: "auth.logout" });
        } finally {
            endSession();
            dispatch(setUser(null));
        }
    }, [dispatch]);

    const onUpdateUser = useCallback((updates: Partial<UserInterface>): void => {
        dispatch(updateUser(updates));
    }, [dispatch]);

    return { user, isLoading, isAuthenticated: !!user, onLogin, onLogout, onUpdateUser };
};
