import { FormField, Modal, ModalActions, ModalContent, ModalDescription, ModalHeader, ModalTitle, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components";
import { t } from "@/hooks";
import type { CompleteSprintModalProps } from "@/interfaces";

/** Sentinel option meaning "close unfinished tasks as not done" (no carry-over). */
const CLOSE_UNFINISHED = "__close__";

/** Complete a sprint: carry unfinished tasks over to another open sprint, or close them as not done. */
export const CompleteSprintModal = ({ sprint, onClose, carryOverTo, onCarryOverChange, options, onConfirm, isLoading }: CompleteSprintModalProps) => (
    <Modal open={!!sprint} onOpenChange={(open) => { if (!open) onClose(); }}>
        <ModalContent className="max-w-md">
            <ModalHeader>
                <ModalTitle>{t("Complete Sprint")}</ModalTitle>
                <ModalDescription>{sprint?.name}</ModalDescription>
            </ModalHeader>
            <div className="space-y-4 mt-2">
                <FormField label={t("Unfinished tasks")} htmlFor="carry-over">
                    <Select value={carryOverTo || CLOSE_UNFINISHED} onValueChange={(v) => onCarryOverChange(v === CLOSE_UNFINISHED ? "" : v)}>
                        <SelectTrigger id="carry-over"><SelectValue /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value={CLOSE_UNFINISHED}>{t("Close them as not done")}</SelectItem>
                            {options.map((o) => <SelectItem key={o.value} value={o.value}>{t("Move to")} {o.label}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </FormField>
            </div>
            <ModalActions onCancel={onClose} onSubmit={onConfirm} submitLabel="Complete Sprint" isSubmitting={isLoading} />
        </ModalContent>
    </Modal>
);
