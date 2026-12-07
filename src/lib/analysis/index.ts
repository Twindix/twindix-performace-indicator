import { TASK_PRIORITY_OPTIONS, TASK_STATUSES } from "@/constants/tasks";

/**
 * A readable label (a translation key) for a raw value the analysis endpoints group by:
 * a task status, a priority, or a task type. Unknown values become "Words Like This".
 */
export const analysisValueLabel = (value: string): string =>
    TASK_STATUSES.find((s) => s.status === value)?.label
    ?? TASK_PRIORITY_OPTIONS.find((p) => p.value === value)?.label
    ?? value.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
