import { useCallback, useSyncExternalStore } from "react";

import { DEFAULT_APP_SETTINGS } from "@/constants/settings";
import { TRANSLATIONS } from "@/constants/translations";
import { getStorageItem, setStorageItem } from "@/utils";
import { storageKeys } from "@/constants/storage";
import type { AppSettings } from "@/interfaces";

let listeners: (() => void)[] = [];
let cachedSettings: AppSettings | null = null;

const getSettings = (): AppSettings => {
    if (!cachedSettings) {
        cachedSettings = getStorageItem<AppSettings>(storageKeys.settings) ?? DEFAULT_APP_SETTINGS;
    }
    return cachedSettings;
};

const saveSettings = (next: AppSettings) => {
    cachedSettings = next;
    setStorageItem(storageKeys.settings, next);
    document.documentElement.dir = next.language === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = next.language === "ar" ? "ar" : "en";
    listeners.forEach((l) => l());
};

const init = getSettings();
document.documentElement.dir = init.language === "ar" ? "rtl" : "ltr";
document.documentElement.lang = init.language === "ar" ? "ar" : "en";

export const useSettings = (): [AppSettings, (partial: Partial<AppSettings>) => void] => {
    const settings = useSyncExternalStore(
        (cb) => { listeners.push(cb); return () => { listeners = listeners.filter((l) => l !== cb); }; },
        getSettings,
    );
    const update = useCallback((partial: Partial<AppSettings>) => {
        saveSettings({ ...getSettings(), ...partial });
    }, []);
    return [settings, update];
};

/* ─── Translations ───────────────────────────────────────────── */

export const t = (key: string): string => {
    const lang = getSettings().language;
    return TRANSLATIONS[key]?.[lang] ?? key;
};
