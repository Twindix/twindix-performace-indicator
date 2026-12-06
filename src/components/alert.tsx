
import { cn } from "@/utils";
import type { AlertProps } from "@/interfaces";

/** The in-page message for a problem that needs to stay visible (toasts are for passing messages). */
export const Alert = ({ children, tone = "error", className }: AlertProps) => (
    <p role="alert" className={cn("text-sm font-medium", tone === "error" && "text-error", className)}>{children}</p>
);
