/** A number for display, rounded to one decimal, with a suffix; "—" when there's nothing to measure. */
export const formatNumber = (value: number | null | undefined, suffix = ""): string =>
    value === null || value === undefined ? "—" : `${Math.round(value * 10) / 10}${suffix}`;
