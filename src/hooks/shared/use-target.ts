import { useCallback, useState } from "react";

/**
 * Open/close state that remembers what it was opened for (the row being edited, the item
 * being deleted…). `useTarget<true>()` is a plain open/close switch.
 */
export const useTarget = <T>() => {
    const [target, setTarget] = useState<T | null>(null);
    const open = useCallback((item: T) => setTarget(() => item), []);
    const close = useCallback(() => setTarget(null), []);
    return { target, isOpen: target !== null, open, close };
};
