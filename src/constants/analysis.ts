import type { AnalysisSection } from "@/interfaces";

/** Tabs of the admin analysis page, one per `GET /analytics/{section}` (translation keys). */
export const ANALYSIS_TABS: { value: AnalysisSection; label: string; description: string }[] = [
    { value: "delivery", label: "Delivery", description: "Velocity per sprint, weekly throughput and the burndown." },
    { value: "flow", label: "Flow", description: "How long work takes and where it waits." },
    { value: "deadlines", label: "Deadlines", description: "Finished on time vs late, and what is overdue now." },
    { value: "estimation", label: "Estimation", description: "Estimated vs actual hours." },
    { value: "quality", label: "Quality", description: "Not done, reopened and sent-back work." },
    { value: "people", label: "People", description: "What each person finished and how." },
    { value: "progress", label: "Progress", description: "Open sprints and projects right now." },
];

/** Default range shown in the filters: the backend uses the last 90 days when none is sent. */
export const ANALYSIS_DEFAULT_RANGE_DAYS = 90;
