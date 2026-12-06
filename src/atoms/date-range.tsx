import { Calendar } from "lucide-react";

import { cn, formatDate } from "@/utils";
import type { DateRangeProps } from "@/interfaces";

/** "start → end" with a calendar icon, in the user's date format; missing dates show "—". */
export const DateRange = ({ start, end, className, iconClassName }: DateRangeProps) => (
    <div className={cn("flex items-center gap-1 text-text-muted", className)}>
        <Calendar className={cn("h-3 w-3 shrink-0", iconClassName)} />
        <span>{start ? formatDate(start) : "—"} → {end ? formatDate(end) : "—"}</span>
    </div>
);
