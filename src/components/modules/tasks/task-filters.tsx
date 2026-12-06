import { Filter, Plus, Search } from "lucide-react";

import { Button, Card, CardContent, Input } from "@/atoms";
import { Combobox, FilterSelect } from "@/components";
import { ALL_FILTER, buttonsConstants, TASK_PRIORITY_FILTER_OPTIONS, TASK_STATUS_FILTER_OPTIONS, TASK_TYPE_FILTER_OPTIONS } from "@/constants";
import { t } from "@/hooks";
import type { TaskFiltersProps } from "@/interfaces";

/** Search, filters, "Clear all" and "Add Task" above the task list. */
export const TaskFilters = ({ page }: TaskFiltersProps) => (
    <Card className="mb-6">
        <CardContent className="p-5">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <Input
                    startIcon={Search}
                    wrapperClassName="flex-1 min-w-0 sm:min-w-[200px] sm:max-w-sm"
                    placeholder={t("Search tasks or tags...")}
                    value={page.search}
                    onChange={(e) => page.setSearch(e.target.value)}
                />

                <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                    <Filter className="h-4 w-4 text-text-muted hidden sm:block shrink-0" />

                    <FilterSelect value={page.filters.status} onValueChange={(v) => page.setFilter("status", v)} allLabel="All Statuses" options={TASK_STATUS_FILTER_OPTIONS} placeholder={t("Status")} className="w-[150px]" />
                    <FilterSelect value={page.filters.priority} onValueChange={(v) => page.setFilter("priority", v)} allLabel="All Priorities" options={TASK_PRIORITY_FILTER_OPTIONS} placeholder={t("Priority")} className="w-[130px]" />
                    <Combobox
                        value={page.filters.assigned_to}
                        onValueChange={(v) => page.setFilter("assigned_to", v)}
                        placeholder={t("Assignee")}
                        searchPlaceholder={t("Search assignees...")}
                        emptyLabel={t("No matches")}
                        allOption={{ value: ALL_FILTER, label: t("All Assignees") }}
                        options={page.users.map((u) => ({ value: u.id, label: u.full_name }))}
                        triggerClassName="w-[150px]"
                    />
                    <FilterSelect value={page.filters.type} onValueChange={(v) => page.setFilter("type", v)} allLabel="All Types" options={TASK_TYPE_FILTER_OPTIONS} placeholder={t("Type")} className="w-[120px]" />

                    {page.isFiltered && (
                        <Button variant="link" size="sm" className="h-auto px-0 text-xs text-text-muted hover:text-text-dark underline" onClick={page.clearFilters}>
                            {t(buttonsConstants.clearAll)}
                        </Button>
                    )}

                    {page.canCreate && (
                        <Button size="sm" className="gap-1.5 shrink-0" icon={Plus} onClick={page.openAdd}>
                            {t("Add Task")}
                        </Button>
                    )}
                </div>
            </div>
        </CardContent>
    </Card>
);
