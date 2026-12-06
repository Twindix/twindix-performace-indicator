import { Check, ChevronsUpDown, Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";

import { Badge, Input } from "@/atoms";
import { t, useClickOutside, useLanguage } from "@/hooks";
import { cn } from "@/utils";
import type { ComboboxOption, ComboboxProps } from "@/interfaces";

/** Pick several: chosen options show as removable chips above the trigger. */
export const Combobox = (props: ComboboxProps) => {
    const { options, placeholder, emptyLabel, searchPlaceholder, allOption, disabled, className, triggerClassName } = props;
    const { isArabic: isRTL } = useLanguage();
    const selectedValues = props.multiple ? props.values : [props.value];
    const choose = (value: string) => {
        if (props.multiple) {
            props.onValuesChange(props.values.includes(value) ? props.values.filter((v) => v !== value) : [...props.values, value]);
        } else {
            props.onValueChange(value);
            setOpen(false);
        }
    };

    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [activeIndex, setActiveIndex] = useState(0);

    const containerRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const fullOptions = useMemo<ComboboxOption[]>(
        () => (allOption ? [{ value: allOption.value, label: allOption.label }, ...options] : options),
        [options, allOption],
    );

    const filtered = useMemo(() => {
        if (!query.trim()) return fullOptions;
        const q = query.trim().toLowerCase();
        return fullOptions.filter((o) => o.label.toLowerCase().includes(q));
    }, [fullOptions, query]);

    const selected = props.multiple ? undefined : fullOptions.find((o) => o.value === props.value);
    const chosen = props.multiple ? options.filter((o) => props.values.includes(o.value)) : [];

    useClickOutside(containerRef, () => setOpen(false), open);

    useEffect(() => {
        if (open) {
            setActiveIndex(0);
            // Defer focus to next tick so the input is mounted
            queueMicrotask(() => inputRef.current?.focus());
        } else {
            setQuery("");
        }
    }, [open]);

    useEffect(() => {
        if (activeIndex >= filtered.length) setActiveIndex(Math.max(0, filtered.length - 1));
    }, [filtered.length, activeIndex]);

    const handleKey = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Escape") {
            setOpen(false);
            return;
        }
        if (e.key === "ArrowDown") {
            e.preventDefault();
            setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
            return;
        }
        if (e.key === "ArrowUp") {
            e.preventDefault();
            setActiveIndex((i) => Math.max(0, i - 1));
            return;
        }
        if (e.key === "Enter") {
            e.preventDefault();
            const item = filtered[activeIndex];
            if (item) choose(item.value);
        }
    };

    return (
        <div ref={containerRef} className={cn("relative", props.multiple && "flex flex-col gap-2", className)}>
            {chosen.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                    {chosen.map((o) => <Badge key={o.value} variant="chip" onRemove={() => choose(o.value)}>{o.label}</Badge>)}
                </div>
            )}
            <button
                type="button"
                onClick={() => !disabled && setOpen((o) => !o)}
                disabled={disabled}
                aria-haspopup="listbox"
                aria-expanded={open}
                className={cn(
                    "flex items-center justify-between gap-2 w-full rounded-md border border-border bg-card",
                    "h-9 px-3 text-xs sm:text-sm text-text-dark text-start",
                    "transition-colors hover:border-border focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
                    "disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer",
                    open && "ring-2 ring-primary/40",
                    triggerClassName,
                )}
            >
                <span className={cn("truncate flex items-center gap-1.5", !selected && "text-text-muted")}>
                    {selected?.icon}
                    {selected?.label ?? placeholder ?? t("Select...")}
                </span>
                <ChevronsUpDown className="h-3.5 w-3.5 text-text-muted shrink-0 opacity-60" />
            </button>

            {open && (
                <div
                    className={cn(
                        "absolute z-50 mt-1.5 w-full min-w-[200px] rounded-lg border border-border bg-card",
                        "shadow-[0_10px_30px_-10px_rgba(0,0,0,0.2)] overflow-hidden",
                        "animate-in fade-in-0 zoom-in-95",
                        isRTL ? "end-0" : "start-0",
                    )}
                >
                    <div className="relative border-b border-border">
                        <Search className={cn("absolute top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-text-muted", isRTL ? "end-3" : "start-3")} />
                        <Input
                            ref={inputRef}
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onKeyDown={handleKey}
                            placeholder={searchPlaceholder ?? t("Search...")}
                            className={cn("h-9 border-0 rounded-none focus-visible:ring-0 bg-transparent text-xs", isRTL ? "pe-3 ps-9" : "ps-9 pe-3")}
                        />
                        {query && (
                            <button
                                type="button"
                                onClick={() => { setQuery(""); inputRef.current?.focus(); }}
                                className={cn("absolute top-1/2 -translate-y-1/2 text-text-muted hover:text-text-dark", isRTL ? "start-2" : "end-2")}
                                aria-label={t("Clear search")}
                            >
                                <X className="h-3.5 w-3.5" />
                            </button>
                        )}
                    </div>

                    <ul role="listbox" className="max-h-60 overflow-y-auto py-1">
                        {filtered.length === 0 ? (
                            <li className="px-3 py-2 text-xs text-text-muted text-center italic">
                                {emptyLabel ?? t("No results")}
                            </li>
                        ) : (
                            filtered.map((opt, idx) => {
                                const isSelected = selectedValues.includes(opt.value);
                                const isActive = idx === activeIndex;
                                return (
                                    <li key={opt.value} role="option" aria-selected={isSelected}>
                                        <button
                                            type="button"
                                            onMouseEnter={() => setActiveIndex(idx)}
                                            onClick={() => choose(opt.value)}
                                            className={cn(
                                                "w-full flex items-center gap-2 px-3 py-1.5 text-xs text-start cursor-pointer transition-colors",
                                                isActive ? "bg-accent text-accent-foreground" : "text-text-dark",
                                                "hover:bg-accent",
                                            )}
                                        >
                                            {opt.icon}
                                            <span className="flex-1 truncate">{opt.label}</span>
                                            {opt.hint && <span className="text-[10px] text-text-muted">{opt.hint}</span>}
                                            {isSelected && <Check className="h-3.5 w-3.5 text-primary shrink-0" />}
                                        </button>
                                    </li>
                                );
                            })
                        )}
                    </ul>
                </div>
            )}
        </div>
    );
};
