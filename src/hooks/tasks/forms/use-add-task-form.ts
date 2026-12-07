import { useEffect } from "react";

import { EMPTY_ADD_TASK_FORM, MAX_TASK_ASSIGNEES } from "@/constants";
import type { AddTaskFormState, TaskInterface, UseAddTaskFormArgs } from "@/interfaces";
import { toIsoWithTimezone } from "@/lib/tasks";
import { useAppSelector } from "@/store";

import { t, useForm, useInlineEdit } from "../../shared";
import { useCreateTask } from "../use-create-task";

/** The add-task form (`POST /sprints/{id}/tasks`): task fields plus a checklist sent with the task. */
export const useAddTaskForm = ({ isOpen, onCreated }: UseAddTaskFormArgs) => {
    const activeSprintId = useAppSelector((state) => state.sprint.activeSprintId);

    const form = useForm<AddTaskFormState>({
        initialValues: EMPTY_ADD_TASK_FORM,
        validate: (v) => {
            const errors: Record<string, string> = {};
            if (!v.title.trim()) errors.title = t("Title is required");
            if (v.assigneeIds.length === 0) errors.assignee_ids = t("Assignee is required");
            else if (v.assigneeIds.length > MAX_TASK_ASSIGNEES) errors.assignee_ids = t("A task can have at most 20 assignees");
            if (!v.estimatedHours || v.estimatedHours <= 0) errors.estimated_hours = t("Estimated hours is required");
            return errors;
        },
        onSubmit: (v) => {
            if (!activeSprintId) return Promise.resolve(null);
            return createHandler(activeSprintId, {
                title: v.title.trim(),
                description: v.description.trim() || undefined,
                assignee_ids: v.assigneeIds,
                priority: v.priority,
                estimated_hours: v.estimatedHours,
                start_time: toIsoWithTimezone(v.startTime),
                dead_time: toIsoWithTimezone(v.deadline),
                requirements: v.requirements.length > 0 ? v.requirements.map((r) => r.label) : undefined,
            });
        },
        onSuccess: (task) => onCreated(task as TaskInterface),
    });
    const { createHandler } = useCreateTask({ onFieldErrors: form.setFieldErrors });

    useEffect(() => {
        if (isOpen) form.reset();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isOpen]);

    const requirementDraft = useInlineEdit(async (label) => {
        form.setValue("requirements", [...form.values.requirements, { id: `req-${Date.now()}`, label }]);
        return true;
    });

    const removeRequirement = (id: string) =>
        form.setValue("requirements", form.values.requirements.filter((r) => r.id !== id));

    return { ...form, requirementDraft, removeRequirement };
};
