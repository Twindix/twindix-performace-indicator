import type { ConfirmationRequest } from "@/interfaces";

/*
 * 409 CONFIRMATION_REQUIRED: the shared request asks the user through whatever presenter the
 * app registered (the global confirm modal) and waits for the answer.
 */

let presenter: ((request: ConfirmationRequest) => void) | null = null;
let pending: ((ok: boolean) => void) | null = null;

/** Called once at start-up with the function that opens the confirm modal. */
export const setConfirmationPresenter = (fn: (request: ConfirmationRequest) => void) => {
    presenter = fn;
};

/** Ask the user; resolves true when they confirm. */
export const askConfirmation = (request: ConfirmationRequest): Promise<boolean> =>
    new Promise((resolve) => {
        pending?.(false);
        pending = resolve;
        if (presenter) presenter(request);
        else resolve(window.confirm(request.message));
    });

/** The confirm modal reports the user's answer here. */
export const answerConfirmation = (ok: boolean) => {
    pending?.(ok);
    pending = null;
};
