import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import { getStorageItem } from "@/utils";
import { storageKeys } from "@/constants/storage";
import type { SprintState } from "@/interfaces";

const initialState: SprintState = {
    activeSprintId: getStorageItem<string>(storageKeys.activeSprintId) ?? "",
};

export const sprintSlice = createSlice({
    name: "sprint",
    initialState,
    reducers: {
        setActiveSprint: (state, action: PayloadAction<string>) => {
            state.activeSprintId = action.payload;
        },
    },
});

export const { setActiveSprint } = sprintSlice.actions;
