import { DataTable, MetricBox } from "@/components";
import { t } from "@/hooks";
import type { AnalysisSectionProps, EstimationRowInterface } from "@/interfaces";
import { formatNumber } from "@/utils";

import { AnalysisPanel } from "./analysis-panel";

const estimationColumns = <T extends EstimationRowInterface>(first: { header: string; cell: (r: T) => React.ReactNode }) => [
    first,
    { header: t("Tasks"), cell: (r: T) => r.tasks, align: "end" as const },
    { header: t("Estimated"), cell: (r: T) => formatNumber(r.avg_estimated_hours, "h"), align: "end" as const },
    { header: t("Actual"), cell: (r: T) => formatNumber(r.avg_actual_hours, "h"), align: "end" as const },
    { header: t("Accuracy"), cell: (r: T) => formatNumber(r.accuracy, "×"), align: "end" as const },
];

export const EstimationSection = ({ data }: AnalysisSectionProps<"estimation">) => (
    <div className="space-y-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <MetricBox label={t("Tasks")} value={data.overall.tasks} />
            <MetricBox label={t("Avg estimated")} value={data.overall.avg_estimated_hours} suffix="h" />
            <MetricBox label={t("Avg actual")} value={data.overall.avg_actual_hours} suffix="h" />
            <MetricBox label={t("Accuracy (actual ÷ estimate)")} value={data.overall.accuracy} suffix="×" />
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            <AnalysisPanel title={t("By person")}>
                <DataTable rows={data.by_member} rowKey={(r) => r.user.id} emptyLabel={t("No finished tasks in this range")} columns={estimationColumns<(typeof data.by_member)[number]>({ header: t("Person"), cell: (r) => r.user.full_name })} />
            </AnalysisPanel>
            <AnalysisPanel title={t("By type")}>
                <DataTable rows={Object.entries(data.by_type).map(([type, row]) => ({ type, ...row }))} rowKey={(r) => r.type} emptyLabel={t("No finished tasks in this range")} columns={estimationColumns<EstimationRowInterface & { type: string }>({ header: t("Type"), cell: (r) => r.type })} />
            </AnalysisPanel>
            <AnalysisPanel title={t("Story points vs cycle time")} className="xl:col-span-2">
                <DataTable
                    rows={data.story_points_vs_cycle_time}
                    rowKey={(r) => String(r.story_points)}
                    emptyLabel={t("No finished tasks in this range")}
                    columns={[
                        { header: t("Story Points"), cell: (r) => r.story_points },
                        { header: t("Tasks"), cell: (r) => r.tasks, align: "end" },
                        { header: t("Avg cycle time"), cell: (r) => formatNumber(r.avg_cycle_hours, "h"), align: "end" },
                    ]}
                />
            </AnalysisPanel>
        </div>
    </div>
);
