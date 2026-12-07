import { CheckCircle2, Edit, ListChecks, Trash2, Users, Zap } from "lucide-react";

import { Button, DateRange } from "@/atoms";
import { ActionsMenu, EntityCard, StatusBadge } from "@/components";
import { buttonsConstants, SPRINT_STATUS_BADGES } from "@/constants";
import { t } from "@/hooks";
import type { SprintCardProps } from "@/interfaces";

export const SprintCard = ({ sprint, canEdit, canActivate, canComplete, canDelete, onEdit, onActivate, onComplete, onDelete, onOpenTasks, onOpenMembers }: SprintCardProps) => {
    // Task counts come with the sprint detail only; list rows have none.
    const summary = sprint.task_summary;
    const tasksDone = summary?.completed_tasks ?? 0;
    const tasksTotal = summary?.total_tasks ?? 0;
    const progress = tasksTotal > 0 ? Math.round((tasksDone / tasksTotal) * 100) : 0;

    return (
        <EntityCard
            title={sprint.name}
            badge={<StatusBadge status={sprint.status ?? "planned"} config={SPRINT_STATUS_BADGES} />}
            menu={
                <ActionsMenu
                    items={[
                        { label: "Activate", icon: Zap, onSelect: onActivate, hidden: !canActivate || sprint.status === "active" || sprint.status === "completed" },
                        { label: "Complete", icon: CheckCircle2, onSelect: onComplete, hidden: !canComplete || sprint.status === "completed" },
                        { label: buttonsConstants.edit, icon: Edit, onSelect: onEdit, hidden: !canEdit, separatorBefore: true },
                        { label: buttonsConstants.delete, icon: Trash2, onSelect: onDelete, hidden: !canDelete, danger: true },
                    ]}
                />
            }
            footer={
                <>
                    <Button size="sm" className="flex-1 gap-1.5" icon={ListChecks} iconClassName="h-3.5 w-3.5" onClick={onOpenTasks}>
                        {t("Tasks")}
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 gap-1.5" icon={Users} iconClassName="h-3.5 w-3.5" onClick={onOpenMembers}>
                        {t("Members")}
                    </Button>
                </>
            }
            footerClassName="pt-1"
        >
            <DateRange start={sprint.start_date} end={sprint.end_date} className="gap-2 text-xs" iconClassName="h-3.5 w-3.5" />

            {summary && (
                <div>
                    <div className="flex items-center justify-between text-[11px] text-text-muted mb-1">
                        <span>{t("Tasks")}</span>
                        <span>{tasksDone} / {tasksTotal}</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                        <div className="h-full bg-success transition-all" style={{ width: `${progress}%` }} />
                    </div>
                </div>
            )}
        </EntityCard>
    );
};
