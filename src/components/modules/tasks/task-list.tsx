import { ListChecks } from "lucide-react";

import { Badge, Card, CardContent } from "@/atoms";
import { UserAvatar } from "@/components";
import { TASK_PRIORITY_VARIANT } from "@/constants";
import { t } from "@/hooks";
import { getTaskStatusMeta } from "@/lib/tasks";
import { capitalize, cn } from "@/utils";
import type { TaskListProps } from "@/interfaces";

export const TaskList = ({ tasks, onSelect }: TaskListProps) => (
    <div className="flex flex-col gap-2">
        {tasks.map((task) => {
            const status = getTaskStatusMeta(task.status);
            const reqs = task.requirements ?? [];
            const reqsDone = reqs.filter((r) => r.is_done).length;
            return (
                <Card key={task.id} className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => onSelect(task)}>
                    <CardContent className="p-4 flex items-center gap-4">
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                                {task.task_number && <span className="text-xs text-text-muted">{task.task_number}</span>}
                                <p className="text-sm font-semibold text-text-dark truncate">{task.title}</p>
                            </div>
                            <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                                <span className="flex items-center gap-1.5 text-xs text-text-secondary">
                                    <span className={cn("h-2 w-2 rounded-full", status.color)} />
                                    {t(status.label)}
                                </span>
                                <Badge variant={TASK_PRIORITY_VARIANT[task.priority] ?? "default"} className="text-[10px]">{t(capitalize(task.priority))}</Badge>
                                {reqs.length > 0 && (
                                    <span className="flex items-center gap-1 text-xs text-text-muted">
                                        <ListChecks className="h-3 w-3" />
                                        {reqsDone}/{reqs.length}
                                    </span>
                                )}
                                {task.story_points != null && <span className="text-xs text-text-muted">{task.story_points} {t("pts")}</span>}
                            </div>
                        </div>
                        {task.assignee ? (
                            <span className="shrink-0">
                                <UserAvatar initials={task.assignee.avatar_initials} name={task.assignee.full_name} nameClassName="text-xs font-normal text-text-secondary hidden sm:inline" />
                            </span>
                        ) : (
                            <span className="text-xs text-text-muted shrink-0">{t("Unassigned")}</span>
                        )}
                    </CardContent>
                </Card>
            );
        })}
    </div>
);
