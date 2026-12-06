import { commonData } from "@/constants";

import { deleteCookieHandler, getCookieHandler, setCookieHandler } from "./cookies";

/** The signed-in session lives in two cookies: the bearer token and its `expires_at`. */

export const getToken = (): string | null => getCookieHandler(commonData.token.tokenKey);

export const getTokenExpiry = (): string | null => getCookieHandler(commonData.token.expiresAtKey);

export const saveSession = (token: string, expiresAt: string) => {
    setCookieHandler(commonData.token.tokenKey, token);
    setCookieHandler(commonData.token.expiresAtKey, expiresAt);
};

export const clearSession = () => {
    deleteCookieHandler(commonData.token.tokenKey);
    deleteCookieHandler(commonData.token.expiresAtKey);
};
