import * as AvatarPrimitive from "@radix-ui/react-avatar";
import { type ComponentPropsWithoutRef, forwardRef } from "react";

import { cn } from "@/utils";
import type { UserAvatarProps } from "@/interfaces";

export const Avatar = forwardRef<HTMLSpanElement, ComponentPropsWithoutRef<typeof AvatarPrimitive.Root>>(({ className, ...props }, ref) => (
    <AvatarPrimitive.Root ref={ref} className={cn("relative flex h-9 w-9 shrink-0 overflow-hidden rounded-full", className)} {...props} />
));
Avatar.displayName = "Avatar";

export const AvatarFallback = forwardRef<HTMLSpanElement, ComponentPropsWithoutRef<typeof AvatarPrimitive.Fallback>>(({ className, ...props }, ref) => (
    <AvatarPrimitive.Fallback ref={ref} className={cn("flex h-full w-full items-center justify-center rounded-full bg-primary-lighter text-primary-medium text-xs font-semibold", className)} {...props} />
));
AvatarFallback.displayName = "AvatarFallback";

/** A person's initials avatar, optionally followed by their name. */
export const UserAvatar = ({ initials, name, className, fallbackClassName, nameClassName }: UserAvatarProps) => {
    const avatar = (
        <Avatar className={cn("h-7 w-7", className)}>
            <AvatarFallback className={cn("text-[10px]", fallbackClassName)}>{initials}</AvatarFallback>
        </Avatar>
    );
    if (!name) return avatar;
    return (
        <span className="flex items-center gap-2 min-w-0">
            {avatar}
            <span className={cn("text-sm font-medium text-text-dark truncate", nameClassName)}>{name}</span>
        </span>
    );
};
