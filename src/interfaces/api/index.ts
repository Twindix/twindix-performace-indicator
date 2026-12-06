/** `meta.pagination` on every list response. */
export interface Pagination {
    current_page: number;
    per_page: number;
    total: number;
    last_page: number;
    from: number | null;
    to: number | null;
}

/** Every successful response. `meta` appears on lists only. */
export interface ApiSuccess<T> {
    success: true;
    message: string | null;
    data: T;
    meta?: { pagination?: Pagination };
}

/** Every failed response. `errors` holds field messages (VALIDATION_FAILED) or counts (CONFIRMATION_REQUIRED). */
export interface ApiErrorBody {
    success: false;
    message: string;
    error_code: string;
    errors: Record<string, unknown> | null;
}

/** A page of a list, as the services return it. */
export interface Paginated<T> {
    data: T[];
    meta: Pagination;
}

/** Query string shared by every list: paging, search, sorting, plus list-specific filters (comma-separated values, `_from`/`_to` ranges, 1/0 flags). */
export interface ListParams {
    page?: number;
    per_page?: number;
    search?: string;
    sort_by?: string;
    sort_order?: "asc" | "desc";
    [filter: string]: string | number | boolean | undefined;
}

/** What the confirm modal shows for a 409 CONFIRMATION_REQUIRED. */
export interface ConfirmationRequest {
    message: string;
    details: Record<string, unknown> | null;
}
