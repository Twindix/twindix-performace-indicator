import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import { Theme } from "@/enums";
import { getStorageItem } from "@/utils";
import { storageKeys } from "@/constants/storage";
import type { ThemeState } from "@/interfaces";

const readInitialDarkMode = (): boolean => {
    const stored = getStorageItem<string>(storageKeys.theme);
    if (stored) return stored === Theme.Dark;
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
};

const initialState: ThemeState = {
    isDarkMode: readInitialDarkMode(),
};

export const themeSlice = createSlice({
    name: "theme",
    initialState,
    reducers: {
        setDarkMode: (state, action: PayloadAction<boolean>) => {
            state.isDarkMode = action.payload;
        },
    },
});

export const { setDarkMode } = themeSlice.actions;
