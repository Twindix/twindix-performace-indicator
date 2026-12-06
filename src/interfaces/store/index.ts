import type { ConfirmationRequest } from "../api";
import type { store } from "@/store";
import type { UserInterface } from "@/interfaces";

/* from store/slices/auth.ts */
export interface AuthState {
    user: UserInterface | null;
    isLoading: boolean;
}

/* from store/slices/project.ts */
export interface ProjectState {
    activeProjectId: string;
}

/* from store/slices/sidebar.ts */
export interface SidebarState {
    isOpen: boolean;
}

/* from store/slices/sprint.ts */
export interface SprintState {
    activeSprintId: string;
}

/* from store/slices/theme.ts */
export interface ThemeState {
    isDarkMode: boolean;
}

/* from store/index.ts */
export type RootState = ReturnType<typeof store.getState>;

/* from store/index.ts */
export type AppDispatch = typeof store.dispatch;


export interface ConfirmationState {
    request: ConfirmationRequest | null;
}
