import { useCallback, useMemo, useState } from "react";

import { ALL_FILTER } from "@/constants/filters";

/**
 * Filter values where "all" means "no filter". `params` gives the API-ready values
 * (`undefined` for "all"), `isFiltered` says whether any filter is set.
 */
export const useFilters = <K extends string>(keys: readonly K[]) => {
    const initial = useMemo(() => Object.fromEntries(keys.map((k) => [k, ALL_FILTER])) as Record<K, string>, [keys]);
    const [filters, setFilters] = useState<Record<K, string>>(initial);

    const setFilter = useCallback((key: K, value: string) => setFilters((prev) => ({ ...prev, [key]: value })), []);
    const reset = useCallback(() => setFilters(initial), [initial]);

    const params = useMemo(
        () => Object.fromEntries(Object.entries(filters).map(([k, v]) => [k, v === ALL_FILTER ? undefined : v])) as Record<K, string | undefined>,
        [filters],
    );
    const isFiltered = Object.values(filters).some((v) => v !== ALL_FILTER);

    return { filters, setFilter, reset, params, isFiltered };
};
