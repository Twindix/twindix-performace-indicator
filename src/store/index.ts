import { configureStore } from "@reduxjs/toolkit";
import { type TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";

import { applyTheme, listenerMiddleware } from "./listeners";
import { initSession } from "./session";
export { endSession, startSession } from "./session";
import { setConfirmationPresenter } from "@/lib/api/confirm";

import { authSlice, confirmationSlice, openConfirmation, projectSlice, sidebarSlice, sprintSlice, themeSlice } from "./slices";
import type { RootState, AppDispatch } from "@/interfaces";

export const store = configureStore({
    reducer: {
        auth: authSlice.reducer,
        project: projectSlice.reducer,
        sprint: sprintSlice.reducer,
        sidebar: sidebarSlice.reducer,
        theme: themeSlice.reducer,
        confirmation: confirmationSlice.reducer,
    },
    middleware: (getDefault) => getDefault().prepend(listenerMiddleware.middleware),
});

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export * from "./slices";

applyTheme(store.getState().theme.isDarkMode);
initSession(store.dispatch);
setConfirmationPresenter((request) => store.dispatch(openConfirmation(request)));
