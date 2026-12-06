import { cva } from "class-variance-authority";
import { X } from "lucide-react";

import { cn } from "@/utils";
import type { BadgeProps } from "@/interfaces";

export const badgeVariants = cva(
    "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors",
    {
        variants: {
            variant: {
                default: "bg-primary-lighter text-primary-medium",
                success: "bg-success-light text-success",
                warning: "bg-warning-light text-warning",
                error: "bg-error-light text-error",
                secondary: "bg-muted text-muted-foreground",
                outline: "border border-border text-text-secondary",
                /** Removable chip, e.g. a picked user. */
                chip: "gap-1 bg-primary/10 text-primary ps-2 pe-1",
            },
        },
        defaultVariants: { variant: "default" },
    },
);

export const Badge = ({ className, variant, onRemove, children, ...props }: BadgeProps) => (
    <span className={cn(badgeVariants({ variant, className }))} {...props}>
        {children}
        {onRemove && (
            <button type="button" onClick={onRemove} className="hover:text-error transition-colors cursor-pointer">
                <X className="h-3 w-3" />
            </button>
        )}
    </span>
);
