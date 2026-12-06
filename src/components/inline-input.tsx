import { Button, Input } from "@/atoms";
import { buttonsConstants } from "@/constants/buttons";
import { t } from "@/hooks";
import { cn } from "@/utils";
import type { InlineInputProps } from "@/interfaces";

/** A text field edited in place, driven by `useInlineEdit` (Enter saves, Escape cancels). */
export const InlineInput = ({ edit, placeholder, submitLabel, showCancel = true, cancelVariant = "ghost", className, inputClassName, buttonClassName }: InlineInputProps) => (
    <div className={cn("flex items-center gap-2", className)}>
        <Input
            autoFocus
            value={edit.value}
            onChange={(e) => edit.setValue(e.target.value)}
            onKeyDown={edit.onKeyDown}
            placeholder={placeholder}
            className={inputClassName}
        />
        {submitLabel && (
            <Button size="sm" onClick={edit.save} loading={edit.isSaving} disabled={!edit.canSave} className={buttonClassName}>
                {t(submitLabel)}
            </Button>
        )}
        {showCancel && (
            <Button size="sm" variant={cancelVariant} onClick={edit.cancel} className={buttonClassName}>
                {t(buttonsConstants.cancel)}
            </Button>
        )}
    </div>
);
