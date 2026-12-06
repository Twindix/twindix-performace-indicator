import { type HTMLAttributes, forwardRef } from "react";

import { cn } from "@/utils";
import type { CardProps, CardTitleProps } from "@/interfaces";

export const Card = forwardRef<HTMLDivElement, CardProps>(({ className, variant = "default", ...props }, ref) => (
    <div
        ref={ref}
        className={cn(
            variant === "panel"
                ? "rounded-2xl border border-border bg-card text-card-foreground p-8 shadow-lg"
                : "rounded-[var(--radius-default)] border border-border bg-card text-card-foreground shadow-sm transition-shadow duration-200 hover:shadow-md",
            className,
        )}
        {...props}
    />
));
Card.displayName = "Card";

export const CardHeader = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex flex-col gap-1.5 p-6", className)} {...props} />
));
CardHeader.displayName = "CardHeader";

export const CardTitle = forwardRef<HTMLHeadingElement, CardTitleProps>(({ className, icon: Icon, iconClassName, children, ...props }, ref) => (
    <h3 ref={ref} className={cn("text-lg font-semibold leading-none tracking-tight text-text-dark", Icon && "flex items-center gap-2", className)} {...props}>
        {Icon && <Icon className={cn("h-5 w-5 text-primary shrink-0", iconClassName)} />}
        {children}
    </h3>
));
CardTitle.displayName = "CardTitle";

export const CardContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
    <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
));
CardContent.displayName = "CardContent";
