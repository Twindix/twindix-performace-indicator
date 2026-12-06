import { MetricStatus } from "@/enums";

/** Healthy at 80 and above, warning from 60, critical below that. */
export const getScoreStatus = (score: number): MetricStatus => {
    if (score >= 80) return MetricStatus.Healthy;
    if (score >= 60) return MetricStatus.Warning;
    return MetricStatus.Critical;
};
