import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { AuthState, UserInterface } from "@/interfaces";

const initialState: AuthState = {
    user: null,
    isLoading: true,
};

export const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setUser: (state, action: PayloadAction<UserInterface | null>) => {
            state.user = action.payload;
            state.isLoading = false;
        },
        updateUser: (state, action: PayloadAction<Partial<UserInterface>>) => {
            if (state.user) state.user = { ...state.user, ...action.payload };
        },
        setAuthLoading: (state, action: PayloadAction<boolean>) => {
            state.isLoading = action.payload;
        },
    },
});

export const { setUser, updateUser, setAuthLoading } = authSlice.actions;
