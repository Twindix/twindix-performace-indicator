import { DataTable, MetricBox, UserAvatar } from "@/components";
import { TASK_STATUSES } from "@/constants";
import { t } from "@/hooks";
import type { AnalysisSectionProps } from "@/interfaces";
import { formatDateTime, formatNumber } from "@/utils";

import { AnalysisPanel } from "./analysis-panel";

const statusLabel = (status: string) => TASK_STATUSES.find((s) => s.status === status)?.label ?? status;

export const FlowSection = ({ data }: AnalysisSectionProps<"flow">) => (
    <div className="space-y-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <MetricBox label={t("Cycle time (avg)")} value={data.cycle_time_hours.overall.avg} suffix="h" />
            <MetricBox label={t("Cycle time (median)")} value={data.cycle_time_hours.overall.median} suffix="h" />
            <MetricBox label={t("Lead time (avg)")} value={data.lead_time_hours.overall.avg} suffix="h" />
            <MetricBox label={t("Lead time (median)")} value={data.lead_time_hours.overall.median} suffix="h" />
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            <AnalysisPanel title={t("Cycle time by person")}>
                <DataTable
                    rows={data.cycle_time_hours.by_member}
                    rowKey={(r) => r.user.id}
                    emptyLabel={t("No finished tasks in this range")}
                    columns={[
                        { header: t("Person"), cell: (r) => <UserAvatar initials={r.user.avatar_initials} name={r.user.full_name} className="h-6 w-6" /> },
                        { header: t("Tasks"), cell: (r) => r.count, align: "end" },
                        { header: t("Avg"), cell: (r) => formatNumber(r.avg, "h"), align: "end" },
                        { header: t("Median"), cell: (r) => formatNumber(r.median, "h"), align: "end" },
                    ]}
                />
            </AnalysisPanel>
            <AnalysisPanel title={t("Time in each status")}>
                <DataTable
                    rows={Object.entries(data.time_in_status_hours)}
                    rowKey={([status]) => status}
                    emptyLabel={t("No data yet")}
                    columns={[
                        { header: t("Status"), cell: ([status]) => t(statusLabel(status)) },
                        { header: t("Tasks"), cell: ([, s]) => s.tasks, align: "end" },
                        { header: t("Avg"), cell: ([, s]) => formatNumber(s.avg, "h"), align: "end" },
                        { header: t("Median"), cell: ([, s]) => formatNumber(s.median, "h"), align: "end" },
                    ]}
                />
            </AnalysisPanel>
        </div>
        <AnalysisPanel title={t("Stuck longest (open tasks)")}>
            <DataTable
                rows={data.aging}
                rowKey={(r) => r.task.id}
                emptyLabel={t("No open tasks")}
                columns={[
                    { header: t("Task"), cell: (r) => <span>{r.task.task_number} · {r.task.title}</span> },
                    { header: t("Status"), cell: (r) => t(statusLabel(r.task.status)) },
                    { header: t("Assignee"), cell: (r) => r.assignee?.full_name ?? t("Unassigned") },
                    { header: t("In status since"), cell: (r) => formatDateTime(r.in_status_since) },
                    { header: t("Hours"), cell: (r) => formatNumber(r.hours_in_status, "h"), align: "end" },
                ]}
            />
        </AnalysisPanel>
    </div>
);
