import { useEffect } from "react";

import type { CreateProjectPayloadInterface, ProjectInterface, UseProjectFormArgs } from "@/interfaces";
import { projectsConstants } from "@/constants";
import { runAction } from "@/lib/api";
import { buildEmptyProjectForm } from "@/lib/projects";
import { projectsService } from "@/services";

import { t, useForm } from "../../shared";
import { useCreateProject } from "../use-create-project";
import { useUpdateProject } from "../use-update-project";

const toFormValues = (project: ProjectInterface): CreateProjectPayloadInterface => ({
    name: project.name,
    description: project.description ?? "",
    start_date: project.start_date ?? "",
    end_date: project.end_date ?? "",
    status: project.status,
});

/** Create / edit project form. Name is required. */
export const useProjectForm = ({ editTarget, isOpen, onSaved }: UseProjectFormArgs) => {
    const form = useForm<CreateProjectPayloadInterface>({
        initialValues: buildEmptyProjectForm,
        validate: (v) => (v.name.trim() ? {} : { name: t("Required") }),
        onSubmit: (values) => (editTarget ? updateHandler(editTarget.id, values) : createHandler(values)),
        onSuccess: (project) => onSaved(project as ProjectInterface, !editTarget),
    });
    const { createHandler } = useCreateProject({ onFieldErrors: form.setFieldErrors });
    const { updateHandler } = useUpdateProject({ onFieldErrors: form.setFieldErrors });

    // Load the right values each time the modal opens. List rows are summaries, so editing loads
    // the full project (GET /projects/{id}) and fills the form from it.
    useEffect(() => {
        if (!isOpen) return;
        form.reset(editTarget ? toFormValues(editTarget) : buildEmptyProjectForm());
        if (!editTarget) return;
        let cancelled = false;
        runAction(() => projectsService.detailHandler(editTarget.id), { errorFallback: projectsConstants.errors.detailFetchFailed, context: "projects.detail" })
            .then((project) => { if (project && !cancelled) form.reset(toFormValues(project)); });
        return () => { cancelled = true; };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isOpen, editTarget]);

    return { ...form, isEditing: !!editTarget, canSubmit: !!form.values.name.trim() };
};
