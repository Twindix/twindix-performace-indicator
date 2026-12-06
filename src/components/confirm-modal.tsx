
import { buttonsConstants } from "@/constants/buttons";

import { Modal, ModalActions, ModalContent, ModalHeader, ModalTitle } from "./modal";
import type { ConfirmModalProps } from "@/interfaces";

/** The "are you sure?" modal, with a red confirm button (Delete by default). */
export const ConfirmModal = ({ open, onOpenChange, title, children, onConfirm, isLoading, confirmLabel = buttonsConstants.delete }: ConfirmModalProps) => (
    <Modal open={open} onOpenChange={onOpenChange}>
        <ModalContent className="max-w-sm">
            <ModalHeader>
                <ModalTitle>{title}</ModalTitle>
            </ModalHeader>
            <div className="text-sm text-text-secondary">{children}</div>
            <ModalActions
                onCancel={() => onOpenChange(false)}
                onSubmit={onConfirm}
                submitLabel={confirmLabel}
                submitVariant="destructive"
                isSubmitting={isLoading}
            />
        </ModalContent>
    </Modal>
);
