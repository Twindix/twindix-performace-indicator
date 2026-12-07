import { BarList, MetricBox } from "@/components";
import { TASK_EVENT_REASONS } from "@/constants";
import { t } from "@/hooks";
import type { AnalysisSectionProps } from "@/interfaces";

import { AnalysisPanel } from "./analysis-panel";

export const QualitySection = ({ data }: AnalysisSectionProps<"quality">) => (
    <div className="space-y-4">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
            <MetricBox label={t("Finished")} value={data.finished} />
            <MetricBox label={t("Not Done Rate")} value={data.not_done.rate} suffix="%" />
            <MetricBox label={t("Reopen rate")} value={data.reopened.rate} suffix="%" />
            <MetricBox label={t("Reopened tasks")} value={data.reopened.tasks} />
            <MetricBox label={t("Sent back to ready")} value={data.sent_back_to_ready} />
            <MetricBox label={t("Checklist items ticked")} value={data.open_task_checklists.ticked_rate} suffix="%" />
        </div>
        <AnalysisPanel title={t("Closed by the system")}>
            <BarList
                emptyLabel={t("Nothing closed by the system")}
                items={Object.entries(data.closed_by_system).map(([reason, count]) => ({ label: t(TASK_EVENT_REASONS[reason] ?? reason), value: count }))}
            />
        </AnalysisPanel>
    </div>
);
