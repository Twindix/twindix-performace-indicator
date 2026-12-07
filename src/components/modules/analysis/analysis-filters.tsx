import { DatePicker } from "@/atoms";
import { Combobox, FilterSelect } from "@/components";
import { ALL_FILTER } from "@/constants";
import { t } from "@/hooks";
import type { AnalysisFiltersProps } from "@/interfaces";

/** Date range and project / sprint / person filters shared by every analysis tab. */
export const AnalysisFilters = ({ page }: AnalysisFiltersProps) => (
    <div className="flex flex-wrap items-end gap-3">
        <div className="w-[160px]">
            <p className="text-xs text-text-muted mb-1">{t("From")}</p>
            <DatePicker value={page.from} max={page.to} onChange={page.setFrom} />
        </div>
        <div className="w-[160px]">
            <p className="text-xs text-text-muted mb-1">{t("To")}</p>
            <DatePicker value={page.to} min={page.from} onChange={page.setTo} />
        </div>
        <FilterSelect value={page.projectId} onValueChange={page.setProjectId} allLabel="All Projects" options={page.projectOptions} className="w-[170px] h-10" />
        <FilterSelect value={page.sprintId} onValueChange={page.setSprintId} allLabel="All Sprints" options={page.sprintOptions} className="w-[170px] h-10" />
        <Combobox
            value={page.userId}
            onValueChange={page.setUserId}
            options={page.userOptions}
            allOption={{ value: ALL_FILTER, label: t("Everyone") }}
            searchPlaceholder={t("Search people...")}
            triggerClassName="w-[170px] h-10"
        />
    </div>
);
