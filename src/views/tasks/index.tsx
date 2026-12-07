import { ClipboardList } from "lucide-react";

import { Button } from "@/atoms";
import { Alert, ConfirmModal, EmptyState, QueryBoundary } from "@/components";
import { PageHeader } from "@/layouts";
import { AddTaskModal, TaskDetailModal, TaskBoard, TaskFilters } from "@/components/modules/tasks";
import { TasksSkeleton } from "@/components/skeletons";
import { buttonsConstants } from "@/constants";
import { getTaskStatusMeta } from "@/lib/tasks";
import { t, useAddTaskForm, useTaskDetail, useTasksPage } from "@/hooks";

export const TasksView = () => {
    const page = useTasksPage();
    const detail = useTaskDetail({
        task: page.selectedTask,
        patchTask: page.patchTask,
        removeTaskLocal: page.removeTaskLocal,
        moveTask: page.moveTask,
        onClose: page.closeTask,
        isReadOnly: page.isReadOnly,
    });
    const addForm = useAddTaskForm({
        isOpen: page.isAddOpen,
        onCreated: (task) => { page.addTaskLocal(task); page.closeAdd(); },
    });
    return (
        <div>
            <PageHeader
                title={t("Task Management")}
                description={t("Use the task detail dialog to move tasks between phases.")}
                actions={
                    <div className="flex items-center gap-2 text-sm text-text-secondary">
                        <span><strong className="text-text-dark">{page.totals.tasks}</strong> {t("tasks")}</span>
                    </div>
                }
            />

            {page.isReadOnly && <Alert className="mb-4">{t("This project or sprint is on hold or completed, so you can view it but not change it.")}</Alert>}

            <TaskFilters page={page} />

            <QueryBoundary
                isLoading={page.isLoading && page.tasks.length === 0}
                skeleton={<TasksSkeleton />}
                isError={page.isError}
                onRetry={page.refetch}
                empty={page.tasks.length === 0}
                emptyState={page.isFiltered ? (
                    <EmptyState
                        icon={ClipboardList}
                        title={t("No tasks found")}
                        description={t("Try adjusting your filters or search query.")}
                        action={<Button variant="outline" size="sm" onClick={page.clearFilters}>{t(buttonsConstants.clearAll)}</Button>}
                    />
                ) : (
                    <EmptyState
                        icon={ClipboardList}
                        title={page.activeSprintId ? t("No tasks yet") : t("No sprint selected")}
                        description={page.activeSprintId ? t("Add the first task to this sprint.") : t("Pick a project and sprint from the top bar to see its tasks.")}
                    />
                )}
            >
                <TaskBoard tasks={page.tasks} onSelect={page.openTask} onMoveAll={page.askMoveAll} isMovingAll={page.isMovingAll} />
            </QueryBoundary>

            <TaskDetailModal task={page.selectedTask} onClose={page.closeTask} detail={detail} />
            <AddTaskModal open={page.isAddOpen} onClose={page.closeAdd} members={page.users} form={addForm} />

            <ConfirmModal
                open={!!page.bulkMove}
                onOpenChange={(open) => { if (!open) page.cancelMoveAll(); }}
                title={t("Move all tasks")}
                confirmLabel={t("Move")}
                onConfirm={page.confirmMoveAll}
                isLoading={page.isMovingAll}
            >
                {page.bulkMove && (
                    <>
                        {t("Move every task you can from")} <strong className="text-text-dark">{t(getTaskStatusMeta(page.bulkMove.from).label)}</strong> {t("to")} <strong className="text-text-dark">{t(getTaskStatusMeta(page.bulkMove.to).label)}</strong>?{" "}
                        {t("Tasks you aren't assigned to, or that can't move yet, stay where they are.")}
                    </>
                )}
            </ConfirmModal>
        </div>
    );
};
