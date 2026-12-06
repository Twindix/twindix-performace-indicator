import { ALL_FILTER } from "@/constants";
import { t } from "@/hooks";
import { cn } from "@/utils";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./select";
import type { FilterSelectProps } from "@/interfaces";

/** A filter dropdown whose first option means "no filter". */
export const FilterSelect = ({ value, onValueChange, allLabel, options, placeholder, className }: FilterSelectProps) => (
    <Select value={value} onValueChange={onValueChange}>
        <SelectTrigger className={cn("h-9 text-xs sm:text-sm", className)}>
            <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
            <SelectItem value={ALL_FILTER}>{t(allLabel)}</SelectItem>
            {options.map((o) => <SelectItem key={o.value} value={o.value}>{t(o.label)}</SelectItem>)}
        </SelectContent>
    </Select>
);
