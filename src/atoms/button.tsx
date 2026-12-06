import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { forwardRef } from "react";

import { cn } from "@/utils";
import type { ButtonProps } from "@/interfaces";

export const buttonVariants = cva(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-default)] text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
    {
        variants: {
            variant: {
                default: "bg-primary text-primary-foreground shadow-sm hover:bg-primary-dark active:scale-[0.98]",
                destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
                outline: "border border-border bg-transparent text-text-dark hover:bg-accent hover:text-accent-foreground",
                secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
                ghost: "text-text-dark hover:bg-accent hover:text-accent-foreground",
                /** Quiet icon buttons (row menus, close ×, edit pencil): muted until hovered. */
                subtle: "text-text-muted hover:text-text-dark hover:bg-muted",
                /** Text-only delete actions that sit inside content rather than in a footer. */
                "ghost-destructive": "text-error hover:text-error hover:bg-error-light",
                link: "text-primary underline-offset-4 hover:underline",
            },
            size: {
                default: "h-10 px-4 py-2",
                sm: "h-8 px-3 text-xs",
                lg: "h-12 px-6 text-base",
                icon: "h-10 w-10",
                "icon-sm": "h-8 w-8",
                "icon-xs": "h-6 w-6 rounded-md",
            },
        },
        defaultVariants: { variant: "default", size: "default" },
    },
);

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, asChild = false, loading = false, disabled, icon: Icon, iconClassName, children, ...props }, ref) => {
        const Comp = asChild ? Slot : "button";
        const isDisabled = disabled || loading;
        const content = asChild ? children : (
            <>
                {loading && <span aria-hidden className="h-4 w-4 shrink-0 rounded-full border-2 border-current border-t-transparent animate-spin" />}
                {!loading && Icon && <Icon className={cn("h-4 w-4 shrink-0", iconClassName)} />}
                {children}
            </>
        );
        return (
            <Comp
                className={cn(buttonVariants({ variant, size, className }))}
                ref={ref}
                disabled={isDisabled}
                aria-busy={loading || undefined}
                {...props}
            >
                {content}
            </Comp>
        );
    },
);

Button.displayName = "Button";
