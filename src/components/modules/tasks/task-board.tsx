import { Button } from "@/atoms";
import { TASK_STATUS_ICONS } from "@/constants";
import { t } from "@/hooks";
import { getColumnMoveTargets, getTaskStatusMeta, groupTasksByStatus } from "@/lib/tasks";
import { cn } from "@/utils";
import type { TaskBoardProps } from "@/interfaces";

import { TaskCard } from "./task-card";

/**
 * The sprint's tasks as a pipeline: one column per status, in flow order. Each column header has
 * small icon buttons to move all its tasks on, one per status at least one of them may move to.
 */
export const TaskBoard = ({ tasks, onSelect, onMoveAll, isMovingAll }: TaskBoardProps) => (
    <div className="flex gap-4 pb-4 overflow-x-auto min-h-[calc(100vh-14rem)]">
        {groupTasksByStatus(tasks).map(({ status, tasks: columnTasks }) => (
            <div key={status.status} className="flex flex-col w-72 shrink-0 bg-surface rounded-xl overflow-hidden border border-border shadow-sm">
                <div className="p-3 border-b border-border flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-text-dark flex items-center gap-2 min-w-0">
                        <span className={cn("h-2.5 w-2.5 rounded-full shrink-0", status.color)} />
                        <span className="truncate">{t(status.label)}</span>
                    </h3>
                    <div className="flex items-center gap-1 shrink-0">
                        {getColumnMoveTargets(columnTasks).map((to) => {
                            const label = `${t("Move all to")} ${t(getTaskStatusMeta(to).label)}`;
                            return (
                                <Button
                                    key={to}
                                    variant="ghost"
                                    size="icon-xs"
                                    icon={TASK_STATUS_ICONS[to]}
                                    iconClassName="h-3.5 w-3.5"
                                    title={label}
                                    aria-label={label}
                                    disabled={isMovingAll}
                                    onClick={() => onMoveAll(status.status, to)}
                                />
                            );
                        })}
                        <span className="text-[10px] font-semibold text-text-muted bg-muted px-2 py-0.5 rounded-full border border-border">{columnTasks.length}</span>
                    </div>
                </div>
                <div className="flex-1 p-2 space-y-2 overflow-y-auto">
                    {columnTasks.length === 0 && <p className="text-xs text-text-muted italic text-center py-8">{t("No tasks")}</p>}
                    {columnTasks.map((task) => <TaskCard key={task.id} task={task} onSelect={onSelect} />)}
                </div>
            </div>
        ))}
    </div>
);
