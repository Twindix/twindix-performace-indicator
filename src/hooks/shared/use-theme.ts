import { useCallback } from "react";

import { useAppSelector } from "@/store";

import { useUserSettings } from "../auth/use-user-settings";

export const useTheme = () => {
    const isDarkMode = useAppSelector((state) => state.theme.isDarkMode);
    const { saveUserSettings } = useUserSettings();
    const onToggleTheme = useCallback(() => saveUserSettings({ dark_mode: !isDarkMode }), [saveUserSettings, isDarkMode]);
    return { isDarkMode, onToggleTheme };
};
