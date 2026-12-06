import { type RefObject, useEffect, useRef } from "react";

/** Calls `onOutside` on a mouse-down outside `ref`, while `enabled`. */
export const useClickOutside = (ref: RefObject<HTMLElement | null>, onOutside: () => void, enabled = true) => {
    const handlerRef = useRef(onOutside);
    handlerRef.current = onOutside;

    useEffect(() => {
        if (!enabled) return;
        const handler = (e: MouseEvent) => {
            if (!ref.current?.contains(e.target as Node)) handlerRef.current();
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, [ref, enabled]);
};
