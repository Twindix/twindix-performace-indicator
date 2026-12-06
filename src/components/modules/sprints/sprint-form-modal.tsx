import { DatePicker, Input } from "@/atoms";
import { FormField, Modal, ModalActions, ModalContent, ModalHeader, ModalTitle } from "@/components";
import { buttonsConstants } from "@/constants";
import { t } from "@/hooks";
import type { SprintFormModalProps } from "@/interfaces";

export const SprintFormModal = ({ open, onClose, form }: SprintFormModalProps) => {
    const { values, setValue, getError, submit, isSubmitting, isEditing, canSubmit } = form;

    return (
        <Modal open={open} onOpenChange={(o) => { if (!o) onClose(); }}>
            <ModalContent className="max-w-md">
                <ModalHeader>
                    <ModalTitle>{isEditing ? t("Edit Sprint") : t("Add Sprint")}</ModalTitle>
                </ModalHeader>
                <form onSubmit={submit}>
                    <div className="space-y-4 mt-2">
                        <FormField label={t("Name")} htmlFor="name" required error={getError("name")}>
                            <Input id="name" value={values.name} onChange={(e) => setValue("name", e.target.value)} placeholder={t("Sprint 12")} />
                        </FormField>
                        <div className="grid grid-cols-2 gap-3">
                            <FormField label={t("Start Date")} htmlFor="start_date" required error={getError("start_date")}>
                                <DatePicker id="start_date" value={values.start_date} onChange={(v) => setValue("start_date", v)} />
                            </FormField>
                            <FormField label={t("End Date")} htmlFor="end_date" required error={getError("end_date")}>
                                <DatePicker id="end_date" min={values.start_date} value={values.end_date} onChange={(v) => setValue("end_date", v)} />
                            </FormField>
                        </div>
                    </div>
                    <ModalActions
                        onCancel={onClose}
                        submitLabel={isEditing ? buttonsConstants.saveChanges : "Create Sprint"}
                        isSubmitting={isSubmitting}
                        submitDisabled={!canSubmit}
                    />
                </form>
            </ModalContent>
        </Modal>
    );
};
