import { CALENDAR_MONTHS_SHORT } from "@/constants/calendar";
import { DEFAULT_APP_SETTINGS } from "@/constants/settings";
import { storageKeys } from "@/constants/storage";

import { getStorageItem } from "./storage";

const getDateFormat = (): string => {
    const settings = getStorageItem<{ dateFormat?: string }>(storageKeys.settings);
    return settings?.dateFormat ?? DEFAULT_APP_SETTINGS.dateFormat;
};

const pad = (n: number) => n.toString().padStart(2, "0");

const applyFormat = (date: Date, fmt: string): string => {
    const d = date.getDate();
    const m = date.getMonth();
    const y = date.getFullYear();

    switch (fmt) {
        case "DD/MM/YYYY": return `${pad(d)}/${pad(m + 1)}/${y}`;
        case "MM/DD/YYYY": return `${pad(m + 1)}/${pad(d)}/${y}`;
        case "YYYY-MM-DD": return `${y}-${pad(m + 1)}-${pad(d)}`;
        default: return `${CALENDAR_MONTHS_SHORT[m]} ${d}, ${y}`;
    }
};

/** A date in the user's chosen format. Date-only values (YYYY-MM-DD) are read as local dates, not UTC. */
export const formatDate = (dateStr: string): string => {
    const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(dateStr);
    return applyFormat(dateOnly ? new Date(`${dateStr}T00:00:00`) : new Date(dateStr), getDateFormat());
};


/** Today's date as YYYY-MM-DD. */
export const todayIso = (): string => toIsoDate(new Date());

/** A local date as YYYY-MM-DD. */
export const toIsoDate = (d: Date): string =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/** "Jan 2026": month and year only (e.g. "Joined" on the profile). */
export const formatMonthYear = (dateStr: string): string =>
    new Date(dateStr).toLocaleDateString("en-US", { month: "short", year: "numeric" });

/** A timestamp as the user's date format plus local time, e.g. "Dec 7, 2026 · 10:30". */
export const formatDateTime = (iso: string): string => {
    const d = new Date(iso);
    return `${formatDate(iso)} · ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
};
