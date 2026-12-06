import { MetricStatus } from "@/enums";
import type { StatusBadgeConfig } from "@/interfaces";

/** How one status value is shown: its label (translated at render) and badge colour. */
export const METRIC_STATUS_BADGES: StatusBadgeConfig = {
    [MetricStatus.Healthy]: { label: "Healthy", variant: "success" },
    [MetricStatus.Warning]: { label: "Needs Attention", variant: "warning" },
    [MetricStatus.Critical]: { label: "Critical", variant: "error" },
};
