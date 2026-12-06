import type { AxiosError, InternalAxiosRequestConfig } from "axios";
import axios from "axios";

import { apisData, AUTH_UNAUTHORIZED_EVENT, commonData } from "@/constants";
import { NETWORK_ERROR_CODE, SESSION_ENDING_CODES } from "@/constants/api";
import type { ApiErrorBody } from "@/interfaces";

import { clearSession, getToken } from "../auth";
import { ApiError } from "./error";

export const apiClient = axios.create({
    baseURL: apisData.baseUrl,
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    timeout: 30000,
});

apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    const token = getToken();
    if (token && config.headers) config.headers[commonData.token.authorizationHeader] = `${commonData.token.bearerPrefix}${token}`;
    return config;
});

let sessionEnded = false;

/** Allow the next session-ending error to log out again (called after a successful login). */
export const resetAuthState = () => {
    sessionEnded = false;
};

/** Clear the token and tell the app to go to login, once. */
const endSession = (message: string) => {
    if (sessionEnded) return;
    sessionEnded = true;
    clearSession();
    window.dispatchEvent(new CustomEvent(AUTH_UNAUTHORIZED_EVENT, { detail: { message } }));
};

const isErrorBody = (data: unknown): data is ApiErrorBody =>
    !!data && typeof data === "object" && (data as { success?: unknown }).success === false;

/** Every failure becomes an ApiError keyed on the backend's `error_code`. */
apiClient.interceptors.response.use(
    (response) => {
        // A 2xx answer that still carries the error shape.
        if (isErrorBody(response.data)) {
            const body = response.data;
            return Promise.reject(new ApiError(response.status, body.error_code, body.message, body.errors));
        }
        return response;
    },
    (error: AxiosError) => {
        const { response } = error;
        if (!response) return Promise.reject(new ApiError(0, NETWORK_ERROR_CODE, error.message));

        const body = isErrorBody(response.data) ? response.data : null;
        const apiError = new ApiError(response.status, body?.error_code ?? "", body?.message ?? error.message, body?.errors ?? null);
        if (SESSION_ENDING_CODES.includes(apiError.code)) endSession(apiError.message);
        return Promise.reject(apiError);
    },
);
