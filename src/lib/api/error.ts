import { API_ERROR_CODES } from "@/constants/api";

/** A failed request, as every layer above the client sees it. `code` is the backend's `error_code`. */
export class ApiError extends Error {
    constructor(
        public statusCode: number,
        public code: string,
        message: string,
        /** Field messages for VALIDATION_FAILED, counts for CONFIRMATION_REQUIRED, otherwise null. */
        public errors: Record<string, unknown> | null = null,
    ) {
        super(message);
        this.name = "ApiError";
    }

    /** `errors[field]` as lists of messages, when this is a validation failure. */
    get fieldErrors(): Record<string, string[]> | undefined {
        if (this.code !== API_ERROR_CODES.validationFailed || !this.errors) return undefined;
        return this.errors as Record<string, string[]>;
    }
}

export const getErrorMessage = (error: unknown, fallback?: string): string => {
    if (error instanceof Error && error.message) return error.message;
    return fallback ?? "Something went wrong. Please try again.";
};
