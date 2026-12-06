import { MetricStatus } from "@/enums";

export const SCORE_GAUGE_SIZES = {
    sm: { container: "h-20 w-20", text: "text-lg", label: "text-[9px]", inner: "h-14 w-14" },
    md: { container: "h-32 w-32", text: "text-3xl", label: "text-xs", inner: "h-24 w-24" },
    lg: { container: "h-44 w-44", text: "text-5xl", label: "text-sm", inner: "h-36 w-36" },
} as const;

/** Ring colour for each health status. */
export const SCORE_GAUGE_COLORS: Record<MetricStatus, string> = {
    [MetricStatus.Healthy]: "var(--raw-success)",
    [MetricStatus.Warning]: "var(--raw-warning)",
    [MetricStatus.Critical]: "var(--raw-error)",
};
