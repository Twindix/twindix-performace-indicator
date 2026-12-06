import { apisData } from "@/constants";
import type { ChangePasswordPayloadInterface, LoginResponseInterface, MeInterface, ResetPasswordPayloadInterface, SessionTokenInterface, UserInterface, UserSettingsInterface } from "@/interfaces";
import { api } from "@/lib/api";

export const authService = {
    loginHandler: (email: string, password: string) => api.post<LoginResponseInterface>(apisData.auth.login, { email, password }),
    refreshHandler: () => api.post<SessionTokenInterface>(apisData.auth.refresh),
    logoutHandler: () => api.post<null>(apisData.auth.logout),
    forgotPasswordHandler: (email: string) => api.post<null>(apisData.auth.forgotPassword, { email }),
    resetPasswordHandler: (payload: ResetPasswordPayloadInterface) => api.post<null>(apisData.auth.resetPassword, payload),
    heartbeatHandler: () => api.patch<null>(apisData.auth.heartbeat),
    meHandler: () => api.get<MeInterface>(apisData.auth.me),
    /** `PUT /auth/me`: name and presence only. */
    updateMeHandler: (updates: { full_name?: string; presence_status?: string }) => api.put<UserInterface>(apisData.auth.me, updates),
    updateSettingsHandler: (settings: Partial<UserSettingsInterface>) => api.put<UserSettingsInterface>(apisData.me.settings, settings),
    changePasswordHandler: (payload: ChangePasswordPayloadInterface) => api.put<null>(apisData.me.password, payload),
};
