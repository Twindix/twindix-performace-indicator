import { createListenerMiddleware } from "@reduxjs/toolkit";

import { Theme } from "@/enums";
import { setStorageItem } from "@/utils";
import { storageKeys } from "@/constants/storage";

import { setActiveProject, setActiveSprint, setDarkMode } from "./slices";

/** Side effects that follow state changes: persisting selections and applying the theme to the page. */
export const listenerMiddleware = createListenerMiddleware();

listenerMiddleware.startListening({
    actionCreator: setActiveProject,
    effect: (action) => setStorageItem(storageKeys.activeProjectId, action.payload),
});

listenerMiddleware.startListening({
    actionCreator: setActiveSprint,
    effect: (action) => setStorageItem(storageKeys.activeSprintId, action.payload),
});

export const applyTheme = (isDarkMode: boolean) => {
    document.documentElement.classList.toggle("dark", isDarkMode);
    setStorageItem(storageKeys.theme, isDarkMode ? Theme.Dark : Theme.Light);
};

listenerMiddleware.startListening({
    actionCreator: setDarkMode,
    effect: (action) => applyTheme(action.payload),
});
