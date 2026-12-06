import { useCallback } from "react";

import { useUserSettings } from "../auth/use-user-settings";
import { useSettings } from "./use-settings";
import type { AppSettings } from "@/interfaces";

/** Current interface language, its text direction, and switching it (saved like every other preference). */
export const useLanguage = () => {
    const [settings] = useSettings();
    const { saveUserSettings } = useUserSettings();
    const language = settings.language;
    const isArabic = language === "ar";

    const setLanguage = useCallback((next: AppSettings["language"]) => saveUserSettings({ language: next }), [saveUserSettings]);
    const toggleLanguage = useCallback(() => setLanguage(isArabic ? "en" : "ar"), [setLanguage, isArabic]);

    return { language, isArabic, dir: isArabic ? "rtl" as const : "ltr" as const, setLanguage, toggleLanguage };
};
