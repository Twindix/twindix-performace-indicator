import type { BarListProps } from "@/interfaces";
import { cn } from "@/utils";

/** Labelled horizontal bars scaled to the largest value: a light chart without a chart library. */
export const BarList = ({ items, emptyLabel, barClassName }: BarListProps) => {
    if (items.length === 0) return <p className="text-xs text-text-muted italic py-2">{emptyLabel}</p>;
    const max = Math.max(...items.map((i) => i.value), 1);
    return (
        <ul className="space-y-2">
            {items.map((item) => (
                <li key={item.label} className="grid grid-cols-[minmax(0,8rem)_1fr_auto] items-center gap-3 text-xs">
                    <span className="text-text-secondary truncate">{item.label}</span>
                    <span className="h-2 rounded-full bg-muted overflow-hidden">
                        <span className={cn("block h-full rounded-full bg-primary", barClassName)} style={{ width: `${(item.value / max) * 100}%` }} />
                    </span>
                    <span className="text-text-dark tabular-nums">{item.display ?? item.value}</span>
                </li>
            ))}
        </ul>
    );
};
