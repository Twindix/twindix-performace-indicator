import { useCallback } from "react";
import { useLocation } from "react-router-dom";

/** Whether a nav path is the current page ("/" only matches exactly; others also match their sub-pages). */
export const useIsActiveRoute = () => {
    const { pathname } = useLocation();
    return useCallback(
        (path: string) => (path === "/" ? pathname === path : pathname === path || pathname.startsWith(`${path}/`)),
        [pathname],
    );
};
