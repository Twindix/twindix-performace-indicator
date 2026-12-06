import type { AxiosRequestConfig } from "axios";

import { API_ERROR_CODES, CONFIRMATION_DECLINED_CODE } from "@/constants/api";
import type { ApiSuccess, Paginated } from "@/interfaces";

import { apiClient } from "./axios";
import { askConfirmation } from "./confirm";
import { ApiError } from "./error";

const EMPTY_PAGINATION = { current_page: 1, per_page: 0, total: 0, last_page: 1, from: null, to: null };

/**
 * Send a request and return the success envelope. On 409 CONFIRMATION_REQUIRED it asks the user
 * and, if they agree, sends the same request again with `confirm=true`.
 */
const send = async <T>(config: AxiosRequestConfig): Promise<ApiSuccess<T>> => {
    try {
        const { data } = await apiClient.request<ApiSuccess<T>>(config);
        return data;
    } catch (err) {
        if (!(err instanceof ApiError) || err.code !== API_ERROR_CODES.confirmationRequired) throw err;
        const ok = await askConfirmation({ message: err.message, details: err.errors });
        if (!ok) throw new ApiError(err.statusCode, CONFIRMATION_DECLINED_CODE, err.message);
        const { data } = await apiClient.request<ApiSuccess<T>>({ ...config, params: { ...config.params, confirm: true } });
        return data;
    }
};

/** The one way the app talks to the backend. Each call returns `data`; `list` also returns `meta.pagination`. */
export const api = {
    get: async <T>(url: string, params?: object) => (await send<T>({ method: "get", url, params })).data,
    post: async <T>(url: string, body?: object) => (await send<T>({ method: "post", url, data: body ?? {} })).data,
    put: async <T>(url: string, body?: object) => (await send<T>({ method: "put", url, data: body ?? {} })).data,
    patch: async <T>(url: string, body?: object) => (await send<T>({ method: "patch", url, data: body ?? {} })).data,
    delete: async <T>(url: string, params?: object) => (await send<T>({ method: "delete", url, params })).data,
    list: async <T>(url: string, params?: object): Promise<Paginated<T>> => {
        const res = await send<T[]>({ method: "get", url, params });
        return { data: res.data ?? [], meta: res.meta?.pagination ?? { ...EMPTY_PAGINATION, total: res.data?.length ?? 0 } };
    },
};
