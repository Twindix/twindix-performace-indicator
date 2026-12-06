import type { AppSettings } from "@/interfaces";

export const LANGUAGE_OPTIONS: { value: AppSettings["language"]; label: string }[] = [
    { value: "en", label: "English" },
    { value: "ar", label: "العربية" },
];

export const DATE_FORMAT_OPTIONS: AppSettings["dateFormat"][] = ["MMM D, YYYY", "DD/MM/YYYY", "MM/DD/YYYY", "YYYY-MM-DD"];

export const DEFAULT_APP_SETTINGS: AppSettings = {
    compactView: false,
    language: "en",
    dateFormat: "MMM D, YYYY",
};
