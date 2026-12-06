import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import { getStorageItem } from "@/utils";
import { storageKeys } from "@/constants/storage";
import type { ProjectState } from "@/interfaces";

const initialState: ProjectState = {
    activeProjectId: getStorageItem<string>(storageKeys.activeProjectId) ?? "",
};

export const projectSlice = createSlice({
    name: "project",
    initialState,
    reducers: {
        setActiveProject: (state, action: PayloadAction<string>) => {
            state.activeProjectId = action.payload;
        },
    },
});

export const { setActiveProject } = projectSlice.actions;
