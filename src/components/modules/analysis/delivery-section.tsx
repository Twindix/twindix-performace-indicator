import { BarList, DataTable } from "@/components";
import { t } from "@/hooks";
import type { AnalysisSectionProps } from "@/interfaces";
import { formatDate } from "@/utils";

import { AnalysisPanel } from "./analysis-panel";

export const DeliverySection = ({ data }: AnalysisSectionProps<"delivery">) => (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <AnalysisPanel title={t("Velocity (last 8 sprints)")} className="xl:col-span-2">
            <DataTable
                rows={data.velocity}
                rowKey={(r) => r.sprint.id}
                emptyLabel={t("No sprints in this range")}
                columns={[
                    { header: t("Sprint"), cell: (r) => r.sprint.name },
                    { header: t("Done"), cell: (r) => `${r.tasks_done} / ${r.tasks_total}`, align: "end" },
                    { header: t("Not Done"), cell: (r) => r.tasks_not_done, align: "end" },
                    { header: t("Open"), cell: (r) => r.tasks_open, align: "end" },
                    { header: t("Carried over"), cell: (r) => r.carried_over, align: "end" },
                    { header: t("Points"), cell: (r) => `${r.points_done} / ${r.points_total}`, align: "end" },
                ]}
            />
        </AnalysisPanel>
        <AnalysisPanel title={t("Weekly throughput")}>
            <BarList
                emptyLabel={t("Nothing finished in this range")}
                items={data.throughput.map((w) => ({ label: formatDate(w.week_start), value: w.tasks_done, display: `${w.tasks_done} · ${w.points_done} ${t("pts")}` }))}
            />
        </AnalysisPanel>
        <AnalysisPanel title={data.burndown ? `${t("Burndown")} · ${data.burndown.sprint.name}` : t("Burndown")}>
            {data.burndown ? (
                <DataTable
                    rows={data.burndown.days}
                    rowKey={(d) => d.date}
                    emptyLabel={t("No days yet")}
                    columns={[
                        { header: t("Date"), cell: (d) => formatDate(d.date) },
                        { header: t(data.burndown.unit === "story_points" ? "Points left" : "Tasks left"), cell: (d) => d.remaining, align: "end" },
                        { header: t("Ideal"), cell: (d) => d.ideal, align: "end" },
                    ]}
                />
            ) : <p className="text-xs text-text-muted italic">{t("No active sprint")}</p>}
        </AnalysisPanel>
    </div>
);
