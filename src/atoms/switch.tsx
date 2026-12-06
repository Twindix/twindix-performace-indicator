
import { cn } from "@/utils";
import type { SwitchProps } from "@/interfaces";

export const Switch = ({ checked, onCheckedChange, thumbIcon, disabled, ...props }: SwitchProps) => (
    <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onCheckedChange(!checked)}
        className={cn(
            "relative inline-flex h-8 w-[52px] shrink-0 cursor-pointer items-center rounded-full border-2 transition-colors duration-300 ease-in-out disabled:cursor-not-allowed disabled:opacity-50",
            checked ? "bg-primary border-primary" : "bg-muted border-muted",
        )}
        {...props}
    >
        <span
            className={cn(
                "pointer-events-none inline-flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-md ring-0 transition-transform duration-300 ease-in-out",
                checked ? "translate-x-[22px] rtl:-translate-x-[22px]" : "translate-x-[2px] rtl:-translate-x-[2px]",
            )}
        >
            {thumbIcon}
        </span>
    </button>
);
