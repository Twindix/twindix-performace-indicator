import { createSlice } from "@reduxjs/toolkit";
import type { SidebarState } from "@/interfaces";

const initialState: SidebarState = {
    isOpen: true,
};

export const sidebarSlice = createSlice({
    name: "sidebar",
    initialState,
    reducers: {
        toggleSidebar: (state) => {
            state.isOpen = !state.isOpen;
        },
    },
});

export const { toggleSidebar } = sidebarSlice.actions;
