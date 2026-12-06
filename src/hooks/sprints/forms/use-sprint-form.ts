import { useEffect } from "react";

import type { CreateSprintPayloadInterface, SprintInterface, UseSprintFormArgs } from "@/interfaces";
import { buildEmptySprintForm } from "@/lib/sprints";
import { useAppSelector } from "@/store";

import { t, useForm } from "../../shared";
import { useCreateSprint } from "../use-create-sprint";
import { useUpdateSprint } from "../use-update-sprint";

/** Create / edit sprint form. Name, start and end dates are required. */
export const useSprintForm = ({ editTarget, isOpen, onSaved }: UseSprintFormArgs) => {
    const activeProjectId = useAppSelector((state) => state.project.activeProjectId);

    const form = useForm<CreateSprintPayloadInterface>({
        initialValues: buildEmptySprintForm,
        validate: (v) => {
            const errors: Partial<Record<keyof CreateSprintPayloadInterface, string>> = {};
            if (!v.name.trim()) errors.name = t("Required");
            if (!v.start_date) errors.start_date = t("Required");
            if (!v.end_date) errors.end_date = t("Required");
            return errors;
        },
        onSubmit: (values) => {
            const payload = { ...values, name: values.name.trim() };
            return editTarget ? updateHandler(editTarget.id, payload) : createHandler({ projectId: activeProjectId, payload });
        },
        onSuccess: (sprint) => onSaved(sprint as SprintInterface),
    });
    const { createHandler } = useCreateSprint({ onFieldErrors: form.setFieldErrors });
    const { updateHandler } = useUpdateSprint({ onFieldErrors: form.setFieldErrors });

    useEffect(() => {
        if (!isOpen) return;
        form.reset(editTarget ? { name: editTarget.name, start_date: editTarget.start_date, end_date: editTarget.end_date } : buildEmptySprintForm());
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isOpen, editTarget]);

    const { name, start_date, end_date } = form.values;
    return { ...form, isEditing: !!editTarget, canSubmit: !!name.trim() && !!start_date && !!end_date };
};
