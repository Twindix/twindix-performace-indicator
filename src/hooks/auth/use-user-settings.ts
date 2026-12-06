import { useCallback } from "react";

import type { AppSettings, UserSettingsInterface } from "@/interfaces";
import { runAction } from "@/lib/api";
import { authService } from "@/services";
import { setDarkMode, useAppDispatch } from "@/store";

import { useSettings } from "../shared/use-settings";
import { useAuth } from "./use-auth";

/**
 * The one place user preferences change: applies them in this browser straight away
 * (theme, language, compact view, date format) and, when signed in, saves them to the account.
 */
export const useUserSettings = () => {
    const dispatch = useAppDispatch();
    const { user, onUpdateUser } = useAuth();
    const [, updateLocalSettings] = useSettings();

    const saveUserSettings = useCallback(async (patch: Partial<UserSettingsInterface>) => {
        if (patch.dark_mode != null) dispatch(setDarkMode(patch.dark_mode));
        const local: Partial<AppSettings> = {};
        if (patch.language) local.language = patch.language as AppSettings["language"];
        if (patch.compact_view != null) local.compactView = patch.compact_view;
        if (patch.date_format) local.dateFormat = patch.date_format as AppSettings["dateFormat"];
        if (Object.keys(local).length > 0) updateLocalSettings(local);

        if (!user) return;
        const saved = await runAction(() => authService.updateSettingsHandler(patch), { context: "auth.settings" });
        if (saved) onUpdateUser({ settings: saved });
    }, [dispatch, user, onUpdateUser, updateLocalSettings]);

    return { settings: user?.settings ?? null, saveUserSettings };
};
