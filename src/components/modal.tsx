import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { type ComponentPropsWithoutRef, forwardRef } from "react";

import { Button } from "@/atoms";
import { buttonsConstants } from "@/constants/buttons";
import { t } from "@/hooks/shared/use-settings";
import { cn } from "@/utils";
import type { ModalActionsProps } from "@/interfaces";

export const Modal = DialogPrimitive.Root;

export const ModalOverlay = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>>(({ className, ...props }, ref) => (
    <DialogPrimitive.Overlay ref={ref} className={cn("fixed inset-0 z-50 bg-black/50 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className)} {...props} />
));
ModalOverlay.displayName = "ModalOverlay";

export const ModalContent = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<typeof DialogPrimitive.Content>>(({ className, children, ...props }, ref) => (
    <DialogPrimitive.Portal>
        <ModalOverlay />
        <DialogPrimitive.Content ref={ref} className={cn("fixed left-1/2 top-1/2 z-50 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-[var(--radius-default)] border border-border bg-surface p-6 shadow-xl duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%]", className)} {...props}>
            {children}
            <DialogPrimitive.Close className="absolute right-4 rtl:right-auto rtl:left-4 top-4 z-10 rounded-full p-1 opacity-70 transition-opacity hover:opacity-100 hover:bg-muted focus:outline-none focus:ring-2 focus:ring-ring cursor-pointer">
                <X className="h-4 w-4" />
            </DialogPrimitive.Close>
        </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
));
ModalContent.displayName = "ModalContent";

export const ModalHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
    <div className={cn("flex flex-col gap-1.5 text-center sm:text-start", className)} {...props} />
);

export const ModalTitle = forwardRef<HTMLHeadingElement, ComponentPropsWithoutRef<typeof DialogPrimitive.Title>>(({ className, ...props }, ref) => (
    <DialogPrimitive.Title ref={ref} className={cn("text-lg font-semibold text-text-dark", className)} {...props} />
));
ModalTitle.displayName = "ModalTitle";

export const ModalDescription = forwardRef<HTMLParagraphElement, ComponentPropsWithoutRef<typeof DialogPrimitive.Description>>(({ className, ...props }, ref) => (
    <DialogPrimitive.Description ref={ref} className={cn("text-sm text-text-secondary", className)} {...props} />
));
ModalDescription.displayName = "ModalDescription";

/** The Cancel + submit row at the bottom of every modal. */
export const ModalActions = ({
    onCancel,
    submitLabel,
    onSubmit,
    isSubmitting = false,
    submitDisabled = false,
    submitVariant = "default",
    submitIcon,
    cancelLabel = buttonsConstants.cancel,
    className,
}: ModalActionsProps) => (
    <div className={cn("flex justify-end gap-2 mt-4", className)}>
        <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting}>{t(cancelLabel)}</Button>
        <Button
            type={onSubmit ? "button" : "submit"}
            variant={submitVariant}
            onClick={onSubmit}
            loading={isSubmitting}
            disabled={submitDisabled}
            icon={submitIcon}
        >
            {t(submitLabel)}
        </Button>
    </div>
);
