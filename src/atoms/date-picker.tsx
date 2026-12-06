import { useRef, useState } from "react";

import { useClickOutside } from "@/hooks/shared/use-click-outside";
import { cn, formatDate, todayIso } from "@/utils";

import { Calendar, PickerTrigger } from "./calendar";
import type { DatePickerProps } from "@/interfaces";

export function DatePicker({ value, onChange, min, max, placeholder = "Pick a date", className, disabled, id }: DatePickerProps) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);
    useClickOutside(ref, () => setOpen(false), open);

    const isDisabled = (iso: string) => (!!min && iso < min) || (!!max && iso > max);
    const choose = (iso: string) => { onChange(iso); setOpen(false); };
    const today = todayIso();

    return (
        <div ref={ref} className={cn("relative", className)}>
            <PickerTrigger id={id} disabled={disabled} onClick={() => setOpen((o) => !o)} display={value ? formatDate(value) : ""} placeholder={placeholder} />

            {open && (
                <div className="absolute z-50 mt-2 w-72 rounded-[var(--radius-default)] border border-border bg-popover p-3 shadow-xl animate-scale-in">
                    <Calendar selected={value} onPick={choose} isDisabled={isDisabled} />

                    <div className="mt-3 pt-2 border-t border-border flex items-center justify-between">
                        <button
                            type="button"
                            onClick={() => choose(today)}
                            disabled={isDisabled(today)}
                            className="text-xs text-primary hover:underline disabled:opacity-40"
                        >
                            Today
                        </button>
                        {value && (
                            <button type="button" onClick={() => choose("")} className="text-xs text-text-muted hover:text-error transition-colors">
                                Clear
                            </button>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
