
import { Label } from "@/atoms";
import { cn } from "@/utils";
import type { FormFieldProps } from "@/interfaces";

/** Label + control + error line: the building block of every form. */
export const FormField = ({ label, htmlFor, required, error, icon: Icon, className, children }: FormFieldProps) => (
    <div className={cn("space-y-2", className)}>
        <Label htmlFor={htmlFor} className={Icon ? "flex items-center gap-2" : undefined}>
            {Icon && <Icon className="h-4 w-4 text-text-muted" />}
            {label} {required && <span className="text-error">*</span>}
        </Label>
        {children}
        {error && <p className="text-xs text-error">{error}</p>}
    </div>
);
