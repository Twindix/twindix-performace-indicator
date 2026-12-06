import { CalendarIcon, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

import { CALENDAR_MONTHS, CALENDAR_WEEKDAYS } from "@/constants/calendar";
import { cn, toIsoDate } from "@/utils";
import type { CalendarProps, PickerTriggerProps } from "@/interfaces";

const parseIso = (iso?: string): Date | null => {
    if (!iso) return null;
    const [y, m, d] = iso.split("-").map(Number);
    return isNaN(y) || isNaN(m) || isNaN(d) ? null : new Date(y, m - 1, d);
};

/** A month grid with previous/next navigation: the calendar inside every date picker. */
export const Calendar = ({ selected, onPick, isDisabled, initialMonth }: CalendarProps) => {
    const todayIso = toIsoDate(new Date());
    const [viewing, setViewing] = useState(() => {
        const d = parseIso(initialMonth ?? selected) ?? new Date();
        return { year: d.getFullYear(), month: d.getMonth() };
    });

    const shiftMonth = (delta: number) =>
        setViewing((v) => {
            const d = new Date(v.year, v.month + delta, 1);
            return { year: d.getFullYear(), month: d.getMonth() };
        });

    const firstDay = new Date(viewing.year, viewing.month, 1).getDay();
    const daysInMonth = new Date(viewing.year, viewing.month + 1, 0).getDate();
    const cells: (number | null)[] = [...Array(firstDay).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];
    while (cells.length % 7 !== 0) cells.push(null);

    const navButton = "flex h-7 w-7 items-center justify-center rounded-md hover:bg-muted transition-colors";

    return (
        <>
            <div className="flex items-center justify-between mb-3">
                <button type="button" onClick={() => shiftMonth(-1)} className={navButton}>
                    <ChevronLeft className="h-4 w-4 text-text-secondary" />
                </button>
                <span className="text-sm font-semibold text-text-dark">{CALENDAR_MONTHS[viewing.month]} {viewing.year}</span>
                <button type="button" onClick={() => shiftMonth(1)} className={navButton}>
                    <ChevronRight className="h-4 w-4 text-text-secondary" />
                </button>
            </div>

            <div className="grid grid-cols-7 mb-1">
                {CALENDAR_WEEKDAYS.map((d) => (
                    <div key={d} className="flex h-8 items-center justify-center text-[11px] font-medium text-text-muted">{d}</div>
                ))}
            </div>

            <div className="grid grid-cols-7 gap-y-0.5">
                {cells.map((day, i) => {
                    if (day === null) return <div key={`e-${i}`} />;
                    const iso = toIsoDate(new Date(viewing.year, viewing.month, day));
                    const isSelected = selected === iso;
                    const isToday = todayIso === iso;
                    const disabledDay = isDisabled?.(iso) ?? false;
                    return (
                        <button
                            key={day}
                            type="button"
                            disabled={disabledDay}
                            onClick={() => onPick(iso)}
                            className={cn(
                                "flex h-8 w-full items-center justify-center rounded-md text-sm transition-colors",
                                "disabled:cursor-not-allowed disabled:opacity-30",
                                isSelected && "bg-primary text-primary-foreground font-semibold shadow-sm",
                                !isSelected && isToday && "border border-primary text-primary font-medium",
                                !isSelected && !disabledDay && "hover:bg-muted text-text-dark",
                                !isSelected && disabledDay && "text-text-muted",
                            )}
                        >
                            {day}
                        </button>
                    );
                })}
            </div>
        </>
    );
};

/** The field-looking button that opens a date picker. */
export const PickerTrigger = ({ id, disabled, onClick, display, placeholder }: PickerTriggerProps) => (
    <button
        id={id}
        type="button"
        disabled={disabled}
        onClick={onClick}
        className={cn(
            "flex h-10 w-full items-center gap-2 rounded-[var(--radius-default)] border border-input bg-surface px-3 py-2 text-sm transition-colors",
            "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1",
            "disabled:cursor-not-allowed disabled:opacity-50",
            display ? "text-text-dark" : "text-text-muted",
        )}
    >
        <CalendarIcon className="h-4 w-4 shrink-0 text-text-muted" />
        <span className="flex-1 text-start truncate">{display || placeholder}</span>
    </button>
);
