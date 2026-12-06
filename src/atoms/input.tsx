import { forwardRef } from "react";

import { cn } from "@/utils";
import type { InputProps } from "@/interfaces";

const inputClasses = "flex h-10 w-full rounded-[var(--radius-default)] border border-input bg-surface px-3 py-2 text-sm text-text-dark placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50 transition-colors";

export const Input = forwardRef<HTMLInputElement, InputProps>(({ className, type, startIcon: Icon, wrapperClassName, ...props }, ref) => {
    const input = <input type={type} className={cn(inputClasses, Icon && "ps-10", className)} ref={ref} {...props} />;
    if (!Icon) return input;
    return (
        <div className={cn("relative", wrapperClassName)}>
            <Icon className="absolute top-1/2 -translate-y-1/2 start-3 h-4 w-4 text-text-muted pointer-events-none" />
            {input}
        </div>
    );
});

Input.displayName = "Input";
