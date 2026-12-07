import { BarList, DataTable, MetricBox } from "@/components";
import { t } from "@/hooks";
import type { AnalysisSectionProps, OnTimeInterface } from "@/interfaces";
import { formatDate, formatNumber } from "@/utils";

import { AnalysisPanel } from "./analysis-panel";

const onTimeColumns = <T extends OnTimeInterface>(first: { header: string; cell: (r: T) => React.ReactNode }) => [
    first,
    { header: t("Finished"), cell: (r: T) => r.finished, align: "end" as const },
    { header: t("On time"), cell: (r: T) => r.on_time, align: "end" as const },
    { header: t("Late"), cell: (r: T) => r.late, align: "end" as const },
    { header: t("Rate"), cell: (r: T) => formatNumber(r.rate, "%"), align: "end" as const },
];

export const DeadlinesSection = ({ data }: AnalysisSectionProps<"deadlines">) => (
    <div className="space-y-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <MetricBox label={t("On-Time Rate")} value={data.on_time.overall.rate} suffix="%" />
            <MetricBox label={t("Late")} value={data.on_time.overall.late} />
            <MetricBox label={t("Avg lateness")} value={data.lateness_hours.avg} suffix="h" />
            <MetricBox label={t("Overdue now")} value={data.overdue_now.count} />
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            <AnalysisPanel title={t("On time by person")}>
                <DataTable rows={data.on_time.by_member} rowKey={(r) => r.user.id} emptyLabel={t("No finished tasks in this range")} columns={onTimeColumns<(typeof data.on_time.by_member)[number]>({ header: t("Person"), cell: (r) => r.user.full_name })} />
            </AnalysisPanel>
            <AnalysisPanel title={t("On time by project")}>
                <DataTable rows={data.on_time.by_project} rowKey={(r) => r.project.id} emptyLabel={t("No finished tasks in this range")} columns={onTimeColumns<(typeof data.on_time.by_project)[number]>({ header: t("Project"), cell: (r) => r.project.name })} />
            </AnalysisPanel>
            <AnalysisPanel title={t("Late tasks per week")}>
                <BarList
                    emptyLabel={t("Nothing finished in this range")}
                    barClassName="bg-error"
                    items={data.weekly.map((w) => ({ label: formatDate(w.week_start), value: w.late, display: `${w.late} / ${w.on_time + w.late}` }))}
                />
            </AnalysisPanel>
            <AnalysisPanel title={t("Overdue now")}>
                <DataTable
                    rows={data.overdue_now.tasks}
                    rowKey={(r) => r.task.id}
                    emptyLabel={t("Nothing is overdue")}
                    columns={[
                        { header: t("Task"), cell: (r) => `${r.task.task_number} · ${r.task.title}` },
                        { header: t("Assignees"), cell: (r) => (r.assignees.length > 0 ? r.assignees.map((a) => a.full_name).join(", ") : t("Unassigned")) },
                        { header: t("Overdue by"), cell: (r) => formatNumber(r.hours_overdue, "h"), align: "end" },
                    ]}
                />
            </AnalysisPanel>
        </div>
    </div>
);
