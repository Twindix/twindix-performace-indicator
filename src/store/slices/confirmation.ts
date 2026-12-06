import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { ConfirmationRequest, ConfirmationState } from "@/interfaces";

const initialState: ConfirmationState = { request: null };

/** The 409 CONFIRMATION_REQUIRED warning currently on screen, if any. */
export const confirmationSlice = createSlice({
    name: "confirmation",
    initialState,
    reducers: {
        openConfirmation: (state, action: PayloadAction<ConfirmationRequest>) => {
            state.request = action.payload;
        },
        closeConfirmation: (state) => {
            state.request = null;
        },
    },
});

export const { openConfirmation, closeConfirmation } = confirmationSlice.actions;
