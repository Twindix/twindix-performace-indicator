import { useEffect, useMemo, useState } from "react";

import { READ_ONLY_STATUSES, TASK_STATUS_MOVES } from "@/constants";
import type { RequirementInterface, TaskStatus, UseTaskDetailArgs } from "@/interfaces";
import { runOptimistic } from "@/lib/api";
import { getAllowedStatusMoves, getStatusMoveBlocker, getTaskStatusMeta, isTaskFinished } from "@/lib/tasks";
import { useAppSelector } from "@/store";

import { usePermissions } from "../permissions";
import { useProjectSprints } from "../projects/use-project-sprints";
import { useCreateRequirement, useDeleteRequirement, useGetRequirement, useToggleRequirement, useUpdateRequirement } from "../requirements";
import { useInlineEdit, useTarget } from "../shared";
import { useDeleteTask } from "./use-delete-task";
import { useMoveTaskToSprint } from "./use-move-task-to-sprint";
import { useTaskHistory } from "./use-task-history";

/**
 * Everything inside the task modal: status moves (guide section 5), requirements (load, tick, and for
 * admins add/edit/delete), history, moving the task to another sprint, and deleting it.
 */
export const useTaskDetail = ({ task, patchTask, removeTaskLocal, moveTask, onClose, isReadOnly, isWorkActive }: UseTaskDetailArgs) => {
    const p = usePermissions();
    const isAdmin = p.role === "admin";
    const activeProjectId = useAppSelector((state) => state.project.activeProjectId);
    const { sprints } = useProjectSprints(activeProjectId);
    const { getAllHandler } = useGetRequirement();
    const { createHandler } = useCreateRequirement();
    const { updateHandler } = useUpdateRequirement();
    const { toggleHandler } = useToggleRequirement();
    const { deleteHandler: deleteRequirementHandler } = useDeleteRequirement();
    const { deleteHandler: deleteTaskHandler, isLoading: isDeletingTask } = useDeleteTask();
    const { moveHandler, isLoading: isMovingSprint } = useMoveTaskToSprint();
    const confirmDelete = useTarget<true>();
    const editingReq = useTarget<string>();
    const [isFetchingReqs, setIsFetchingReqs] = useState(false);
    const [showHistory, setShowHistory] = useState(false);

    const taskId = task?.id;
    const history = useTaskHistory(taskId, showHistory);
    const requirements = task?.requirements ?? [];
    const setRequirements = (next: RequirementInterface[]) => { if (taskId) patchTask(taskId, { requirements: next }); };

    // Load requirements whenever a task is opened; close the history view for the new task.
    useEffect(() => {
        setShowHistory(false);
        if (!taskId) return;
        setIsFetchingReqs(true);
        getAllHandler(taskId).then((reqs) => {
            if (reqs) patchTask(taskId, { requirements: reqs });
            setIsFetchingReqs(false);
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [taskId]);

    const isAssignee = !!task && p.tasks.isAssignee(task);
    const isFinished = isTaskFinished(task?.status);
    const canWork = !!task && !isReadOnly;
    // Finished tasks' requirements are frozen until the task is reopened (422 TASK_FINISHED).
    const canToggleRequirements = canWork && !isFinished && p.tasks.toggleRequirement(task);
    const canManageRequirements = canWork && !isFinished && p.tasks.manageRequirements();

    const statusMoves = useMemo(
        () => (task && canWork ? getAllowedStatusMoves(task, { isAdmin, isAssignee }) : []),
        [task, canWork, isAdmin, isAssignee],
    );

    const addRequirement = useInlineEdit(async (content) => {
        if (!taskId) return null;
        const created = await createHandler(taskId, { content });
        if (created) setRequirements([...requirements, created]);
        return created;
    });

    const editRequirement = useInlineEdit(async (content) => {
        const id = editingReq.target;
        if (!id) return null;
        const updated = await updateHandler(id, { content });
        if (updated) {
            setRequirements(requirements.map((r) => (r.id === id ? { ...r, content: updated.content } : r)));
            editingReq.close();
        }
        return updated;
    });

    const startEditRequirement = (req: RequirementInterface) => { editingReq.open(req.id); editRequirement.start(req.content ?? ""); };
    const cancelEditRequirement = () => { editingReq.close(); editRequirement.cancel(); };

    /** Ticks with an explicit `is_done`, so a double click can't flip it back. */
    const toggleRequirement = (req: RequirementInterface) =>
        runOptimistic({
            apply: () => setRequirements(requirements.map((r) => (r.id === req.id ? { ...r, is_done: !req.is_done } : r))),
            request: () => toggleHandler(req.id, !req.is_done),
            rollback: () => setRequirements(requirements.map((r) => (r.id === req.id ? { ...r, is_done: req.is_done } : r))),
            onSuccess: (res) => setRequirements(requirements.map((r) => (r.id === req.id ? { ...r, is_done: res.is_done } : r))),
        });

    const removeRequirement = async (req: RequirementInterface) => {
        if (await deleteRequirementHandler(req.id)) setRequirements(requirements.filter((r) => r.id !== req.id));
    };

    const deleteTask = async () => {
        confirmDelete.close();
        if (taskId && await deleteTaskHandler(taskId)) {
            removeTaskLocal(taskId);
            onClose();
        }
    };

    /** Sprints the task can move to: this project's open sprints other than its own. */
    const sprintOptions = sprints
        .filter((s) => s.id !== task?.sprint_id && !READ_ONLY_STATUSES.includes(s.status) && s.status !== "archived")
        .map((s) => ({ value: s.id, label: s.name }));

    const moveToSprint = async (sprintId: string) => {
        if (taskId && await moveHandler(taskId, sprintId)) {
            removeTaskLocal(taskId);
            onClose();
        }
    };

    return {
        status: getTaskStatusMeta(task?.status),
        statusMoves: statusMoves.map((to) => ({
            status: to,
            label: getTaskStatusMeta(to).label,
            direction: task && TASK_STATUS_MOVES[task.status].forward.includes(to) ? "forward" as const : "back" as const,
            blockedReason: task ? getStatusMoveBlocker(task, to, { isWorkActive }) : null,
        })),
        /** Moves the task on, then closes the window once the change is saved. */
        moveTo: async (to: TaskStatus) => { if (task && await moveTask(task, to)) onClose(); },
        isReadOnly,
        canDelete: p.tasks.delete(),
        requirements,
        isFetchingReqs,
        canToggleRequirements,
        canManageRequirements,
        addRequirement,
        editingRequirementId: editingReq.target,
        editRequirement,
        startEditRequirement,
        cancelEditRequirement,
        toggleRequirement,
        removeRequirement,
        showHistory,
        toggleHistory: () => setShowHistory((v) => !v),
        history,
        canMoveToSprint: p.tasks.moveToSprint() && sprintOptions.length > 0,
        sprintOptions,
        moveToSprint,
        isMovingSprint,
        isConfirmingDelete: confirmDelete.isOpen,
        askDelete: () => confirmDelete.open(true),
        cancelDelete: confirmDelete.close,
        deleteTask,
        isDeletingTask,
    };
};
