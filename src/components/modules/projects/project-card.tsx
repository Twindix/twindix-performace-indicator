import { BarChart3, Edit, FolderKanban, LineChart, RotateCcw, Trash2, Users } from "lucide-react";

import { Badge, Button, DateRange } from "@/atoms";
import { ActionsMenu, EntityCard, StatusBadge } from "@/components";
import { buttonsConstants, PROJECT_STATUS_BADGES, PROJECT_STATUSES } from "@/constants";
import { t } from "@/hooks";
import type { ProjectCardProps } from "@/interfaces";

export const ProjectCard = ({ project, canEdit, canDelete, onEdit, onDelete, onStatusChange, onOpenSprints, onOpenMembers, isDeleted = false, onRestore }: ProjectCardProps) => (
    <EntityCard
        title={project.name}
        leading={
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-lighter text-primary-medium shrink-0">
                <FolderKanban className="h-5 w-5" />
            </div>
        }
        badge={<StatusBadge status={project.status} config={PROJECT_STATUS_BADGES} className="text-[10px]" />}
        menu={!isDeleted && (
            <ActionsMenu
                contentClassName="w-44"
                items={[
                    { label: buttonsConstants.edit, icon: Edit, onSelect: onEdit, hidden: !canEdit },
                    {
                        label: "Change Status",
                        icon: LineChart,
                        hidden: !canEdit,
                        submenu: {
                            label: "Set Status",
                            items: PROJECT_STATUSES.map((s) => ({
                                key: s,
                                disabled: s === project.status,
                                onSelect: () => onStatusChange(s),
                                content: <Badge variant={PROJECT_STATUS_BADGES[s].variant} className="text-[10px] pointer-events-none">{t(PROJECT_STATUS_BADGES[s].label)}</Badge>,
                            })),
                        },
                    },
                    { label: buttonsConstants.delete, icon: Trash2, onSelect: onDelete, danger: true, separatorBefore: true, hidden: !canDelete },
                ]}
            />
        )}
        footer={isDeleted ? (
            onRestore && <Button size="sm" variant="outline" className="gap-1.5 w-full" icon={RotateCcw} iconClassName="h-3.5 w-3.5" onClick={onRestore}>{t("Restore")}</Button>
        ) : (
            <>
                <Button size="sm" className="flex-1 gap-1.5" icon={BarChart3} iconClassName="h-3.5 w-3.5" onClick={onOpenSprints}>
                    {t("Sprints")}
                </Button>
                <Button size="sm" variant="outline" className="flex-1 gap-1.5" icon={Users} iconClassName="h-3.5 w-3.5" onClick={onOpenMembers}>
                    {t("Members")}
                </Button>
            </>
        )}
    >
        {project.description && <p className="text-xs text-text-muted line-clamp-2">{project.description}</p>}

        <DateRange start={project.start_date} end={project.end_date} className="text-[11px]" />

        <div className="flex items-center justify-between pt-3 border-t border-border text-[11px] text-text-muted">
            <span>{project.sprint_count ?? 0} {t("sprints")} · {project.tasks_total ?? 0} {t("tasks")}</span>
            <span className="flex items-center gap-1">
                <Users className="h-3 w-3" />
                {project.member_count ?? 0}
            </span>
        </div>
    </EntityCard>
);
