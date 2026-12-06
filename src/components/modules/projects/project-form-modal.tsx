import { DatePicker, Input, Textarea } from "@/atoms";
import { FormField, Modal, ModalActions, ModalContent, ModalHeader, ModalTitle, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components";
import { buttonsConstants, PROJECT_STATUS_BADGES, PROJECT_STATUSES } from "@/constants";
import { t } from "@/hooks";
import type { ProjectFormModalProps, ProjectInterface } from "@/interfaces";

export const ProjectFormModal = ({ open, onClose, form }: ProjectFormModalProps) => {
    const { values, setValue, getError, submit, isSubmitting, isEditing, canSubmit } = form;

    return (
        <Modal open={open} onOpenChange={(o) => { if (!o) onClose(); }}>
            <ModalContent className="max-w-md">
                <ModalHeader>
                    <ModalTitle>{isEditing ? t("Edit Project") : t("Add Project")}</ModalTitle>
                </ModalHeader>
                <form onSubmit={submit}>
                    <div className="space-y-4 mt-2">
                        <FormField label={t("Name")} htmlFor="pj-name" required error={getError("name")}>
                            <Input id="pj-name" value={values.name} onChange={(e) => setValue("name", e.target.value)} placeholder={t("Project name")} />
                        </FormField>
                        <FormField label={t("Description")} htmlFor="pj-desc" error={getError("description")}>
                            <Textarea id="pj-desc" rows={3} value={values.description ?? ""} onChange={(e) => setValue("description", e.target.value)} placeholder={t("What is this project about?")} />
                        </FormField>
                        <div className="grid grid-cols-2 gap-3">
                            <FormField label={t("Start Date")} htmlFor="pj-start" error={getError("start_date")}>
                                <DatePicker id="pj-start" value={values.start_date ?? ""} onChange={(v) => setValue("start_date", v)} />
                            </FormField>
                            <FormField label={t("End Date")} htmlFor="pj-end" error={getError("end_date")}>
                                <DatePicker id="pj-end" min={values.start_date ?? ""} value={values.end_date ?? ""} onChange={(v) => setValue("end_date", v)} />
                            </FormField>
                        </div>
                        <FormField label={t("Status")} htmlFor="pj-status">
                            <Select value={values.status} onValueChange={(v) => setValue("status", v as ProjectInterface["status"])}>
                                <SelectTrigger id="pj-status"><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    {PROJECT_STATUSES.map((s) => <SelectItem key={s} value={s}>{t(PROJECT_STATUS_BADGES[s].label)}</SelectItem>)}
                                </SelectContent>
                            </Select>
                        </FormField>
                    </div>
                    <ModalActions
                        onCancel={onClose}
                        submitLabel={isEditing ? buttonsConstants.saveChanges : "Create Project"}
                        isSubmitting={isSubmitting}
                        submitDisabled={!canSubmit}
                    />
                </form>
            </ModalContent>
        </Modal>
    );
};
