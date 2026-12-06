import { CalendarIcon, Clock } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { TIME_PICKER_DEFAULT_HOUR, TIME_PICKER_MINUTES } from "@/constants/calendar";
import { useClickOutside } from "@/hooks/shared/use-click-outside";
import { cn, formatDate, todayIso } from "@/utils";

import { Calendar, PickerTrigger } from "./calendar";
import type { DateTimePickerProps } from "@/interfaces";

const pad = (n: number) => String(n).padStart(2, "0");
const to12h = (h: number) => `${pad(h % 12 || 12)} ${h >= 12 ? "PM" : "AM"}`;

function parseDateTime(s: string): { date: string; h: number; m: number } | null {
    if (!s) return null;
    const [date, time] = s.split("T");
    if (!date || !time) return null;
    const [h, m] = time.split(":").map(Number);
    if (isNaN(h) || isNaN(m)) return null;
    return { date, h, m };
}

const tabClass = (active: boolean) => cn(
    "flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-medium transition-colors",
    active ? "text-primary border-b-2 border-primary" : "text-text-muted hover:text-text-dark",
);

const optionClass = (active: boolean) => cn(
    "w-full px-4 py-1.5 text-sm text-start whitespace-nowrap transition-colors",
    active ? "bg-primary text-primary-foreground font-medium" : "hover:bg-muted text-text-dark",
);

export function DateTimePicker({ value, onChange, min, placeholder = "Pick date & time", className, disabled, id }: DateTimePickerProps) {
    const [open, setOpen] = useState(false);
    const [tab, setTab] = useState<"date" | "time">("date");
    const ref = useRef<HTMLDivElement>(null);
    const hourListRef = useRef<HTMLDivElement>(null);
    useClickOutside(ref, () => setOpen(false), open);

    const parsed = parseDateTime(value);
    const date = parsed?.date ?? todayIso();
    const hour = parsed?.h ?? TIME_PICKER_DEFAULT_HOUR;
    const minute = parsed?.m ?? 0;
    const emit = (d: string, h: number, m: number) => onChange(`${d}T${pad(h)}:${pad(m)}`);

    const scrollToSelected = useCallback(() => {
        if (parsed?.h === undefined) return;
        const btn = hourListRef.current?.querySelector(`[data-hour="${parsed.h}"]`) as HTMLElement | null;
        btn?.scrollIntoView({ block: "nearest" });
    }, [parsed?.h]);

    useEffect(() => {
        if (open && tab === "time") setTimeout(scrollToSelected, 30);
    }, [open, tab, scrollToSelected]);

    const display = parsed ? `${formatDate(parsed.date)} · ${pad(parsed.h % 12 || 12)}:${pad(parsed.m)} ${to12h(parsed.h).slice(3)}` : "";

    return (
        <div ref={ref} className={cn("relative", className)}>
            <PickerTrigger id={id} disabled={disabled} onClick={() => setOpen((o) => !o)} display={display} placeholder={placeholder} />

            {open && (
                <div className="absolute z-50 mt-2 rounded-[var(--radius-default)] border border-border bg-popover shadow-xl overflow-hidden animate-scale-in">
                    <div className="flex border-b border-border">
                        <button type="button" onClick={() => setTab("date")} className={tabClass(tab === "date")}>
                            <CalendarIcon className="h-3.5 w-3.5" />
                            Date
                        </button>
                        <button type="button" onClick={() => setTab("time")} className={tabClass(tab === "time")}>
                            <Clock className="h-3.5 w-3.5" />
                            Time
                        </button>
                    </div>

                    {tab === "date" && (
                        <div className="p-3 w-72">
                            <Calendar
                                selected={parsed?.date}
                                onPick={(iso) => { emit(iso, hour, minute); setTab("time"); }}
                                isDisabled={(iso) => !!min && iso < min.split("T")[0]}
                            />
                        </div>
                    )}

                    {tab === "time" && (
                        <div className="flex">
                            <div className="flex flex-col min-w-0">
                                <div className="px-3 py-1.5 text-[10px] font-semibold text-text-muted uppercase tracking-wider border-b border-border bg-muted/50 text-center">Hour</div>
                                <div ref={hourListRef} className="h-52 overflow-y-auto scrollbar-thin">
                                    {Array.from({ length: 24 }, (_, h) => (
                                        <button key={h} data-hour={h} type="button" onClick={() => emit(date, h, minute)} className={optionClass(parsed?.h === h)}>
                                            {to12h(h)}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="flex flex-col min-w-0 border-l border-border">
                                <div className="px-3 py-1.5 text-[10px] font-semibold text-text-muted uppercase tracking-wider border-b border-border bg-muted/50 text-center">Min</div>
                                <div className="h-52 overflow-y-auto scrollbar-thin">
                                    {TIME_PICKER_MINUTES.map((m) => (
                                        <button key={m} type="button" onClick={() => { emit(date, hour, m); setOpen(false); }} className={optionClass(parsed?.m === m)}>
                                            :{pad(m)}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
