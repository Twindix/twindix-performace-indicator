/** Colours of the icon circle, icon and status code for each error-screen tone. */
export const ERROR_SCREEN_TONES = {
    primary: { circle: "bg-primary-lighter", icon: "text-primary", code: "text-primary" },
    error: { circle: "bg-error-light", icon: "text-error", code: "text-error" },
    muted: { circle: "bg-muted", icon: "text-text-muted", code: "text-text-muted" },
} as const;
