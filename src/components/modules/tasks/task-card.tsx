import { Clock, ListChecks } from "lucide-react";

import { Badge } from "@/atoms";
import { UserAvatar } from "@/components";
import { TASK_PRIORITY_VARIANT } from "@/constants";
import { t } from "@/hooks";
import { capitalize } from "@/utils";
import type { TaskCardProps } from "@/interfaces";

/** One task in a board column. */
export const TaskCard = ({ task, onSelect }: TaskCardProps) => {
    const reqs = task.requirements ?? [];
    const reqsDone = reqs.filter((r) => r.is_done).length;
    return (
        <div
            className="bg-surface rounded-lg p-3 border border-border shadow-sm hover:shadow-md hover:border-primary transition-all cursor-pointer"
            onClick={() => onSelect(task)}
        >
            <div className="flex items-start justify-between mb-2 gap-2">
                <span className="text-[10px] font-semibold text-text-muted shrink-0">{task.task_number ?? task.id}</span>
                <Badge variant={TASK_PRIORITY_VARIANT[task.priority] ?? "default"} className="text-[9px] px-1.5 py-0.5">{t(capitalize(task.priority))}</Badge>
            </div>

            <p className="text-sm font-medium text-text-dark mb-2 line-clamp-2">{task.title}</p>

            <div className="flex items-center justify-between gap-2 text-[10px] text-text-muted">
                <div className="flex items-center gap-2">
                    {reqs.length > 0 && (
                        <span className="flex items-center gap-1"><ListChecks className="h-3 w-3" />{reqsDone}/{reqs.length}</span>
                    )}
                    {task.story_points != null && <span>{task.story_points} {t("pts")}</span>}
                    {task.estimated_hours ? <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{task.estimated_hours}h</span> : null}
                </div>
                {task.assignee ? (
                    <UserAvatar initials={task.assignee.avatar_initials} name={task.assignee.full_name} className="h-5 w-5" fallbackClassName="text-[8px]" />
                ) : (
                    <span>{t("Unassigned")}</span>
                )}
            </div>
        </div>
    );
};
