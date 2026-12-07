import { useState } from "react";

/** The one tabs hook: which tab is open, and switching it. */
export const useTabs = <T extends string>(initial: T) => {
    const [active, setActive] = useState<T>(initial);
    return { active, setActive: (value: string) => setActive(value as T) };
};
