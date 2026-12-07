import { ArrowDown, ArrowRight, ArrowUp } from "lucide-react";

import { BarList, DataTable, SprintProgressCard } from "@/components";
import { t } from "@/hooks";
import type { AnalysisSectionProps } from "@/interfaces";
import { analysisValueLabel } from "@/lib/analysis";

import { AnalysisPanel } from "./analysis-panel";

const TREND_ICON = { 1: ArrowUp, 0: ArrowRight, [-1]: ArrowDown } as const;
const toBars = (counts: Record<string, number>) => Object.entries(counts).map(([label, value]) => ({ label: t(analysisValueLabel(label)), value }));

export const ProgressSection = ({ data }: AnalysisSectionProps<"progress">) => (
    <div className="space-y-4">
        <AnalysisPanel title={t("Open sprints")}>
            {data.sprints.length === 0 ? (
                <p className="text-xs text-text-muted italic">{t("No open sprints")}</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {data.sprints.map((s) => <SprintProgressCard key={s.sprint.id} progress={s} />)}
                </div>
            )}
        </AnalysisPanel>
        <AnalysisPanel title={t("Projects")}>
            <DataTable
                rows={data.projects}
                rowKey={(r) => r.project.id}
                emptyLabel={t("No projects")}
                columns={[
                    { header: t("Project"), cell: (r) => r.project.name },
                    { header: t("Active sprint"), cell: (r) => r.active_sprint?.name ?? "—" },
                    { header: t("Members"), cell: (r) => r.members, align: "end" },
                    { header: t("Open Tasks"), cell: (r) => r.open_tasks, align: "end" },
                    { header: t("Overdue"), cell: (r) => r.overdue_tasks, align: "end" },
                    {
                        header: t("Done trend"),
                        align: "end",
                        cell: (r) => {
                            const Icon = TREND_ICON[r.trend];
                            return <span className="inline-flex items-center gap-1">{r.tasks_done_before} → {r.tasks_done_recent}<Icon className="h-3.5 w-3.5" /></span>;
                        },
                    },
                ]}
            />
        </AnalysisPanel>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <AnalysisPanel title={t("By status")}><BarList items={toBars(data.distribution.by_status)} emptyLabel={t("No tasks")} /></AnalysisPanel>
            <AnalysisPanel title={t("By priority")}><BarList items={toBars(data.distribution.by_priority)} emptyLabel={t("No tasks")} /></AnalysisPanel>
            <AnalysisPanel title={t("By type")}><BarList items={toBars(data.distribution.by_type)} emptyLabel={t("No tasks")} /></AnalysisPanel>
        </div>
    </div>
);
