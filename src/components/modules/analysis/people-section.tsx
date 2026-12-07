import { DataTable, UserAvatar } from "@/components";
import { ROLE_TIER_LABELS } from "@/constants";
import { t } from "@/hooks";
import type { AnalysisSectionProps, RoleTier } from "@/interfaces";
import { formatDateTime, formatNumber } from "@/utils";

import { AnalysisPanel } from "./analysis-panel";

export const PeopleSection = ({ data }: AnalysisSectionProps<"people">) => (
    <AnalysisPanel title={t("Everyone, most tasks done first")}>
        <DataTable
            rows={data.people}
            rowKey={(r) => r.user.id}
            emptyLabel={t("No people")}
            columns={[
                { header: t("Person"), cell: (r) => <UserAvatar initials={r.user.avatar_initials} name={r.user.full_name} className="h-6 w-6" /> },
                { header: t("Role"), cell: (r) => t(ROLE_TIER_LABELS[r.role_tier as RoleTier] ?? r.role_tier) },
                { header: t("Assigned"), cell: (r) => r.tasks.total, align: "end" },
                { header: t("Open"), cell: (r) => r.tasks.open, align: "end" },
                { header: t("In Progress"), cell: (r) => r.tasks.in_progress, align: "end" },
                { header: t("Done"), cell: (r) => r.done, align: "end" },
                { header: t("Not Done"), cell: (r) => r.not_done, align: "end" },
                { header: t("On-Time Rate"), cell: (r) => formatNumber(r.on_time_rate, "%"), align: "end" },
                { header: t("Cycle time (avg)"), cell: (r) => formatNumber(r.cycle_time_hours.avg, "h"), align: "end" },
                { header: t("Reopen rate"), cell: (r) => formatNumber(r.reopen_rate, "%"), align: "end" },
                { header: t("Status changes / day"), cell: (r) => formatNumber(r.activity.status_changes_per_day), align: "end" },
                { header: t("Last seen"), cell: (r) => (r.activity.last_seen_at ? formatDateTime(r.activity.last_seen_at) : "—") },
            ]}
        />
    </AnalysisPanel>
);
