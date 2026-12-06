import { useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

import type { PageHeaderProps } from "@/interfaces";

import { Header } from "./header";

/*
 * The dashboard layout owns the page header area (`PageHeaderSlot`); each page fills it by
 * rendering `<PageHeader title … actions />`, which is drawn into that area.
 */

let slot: HTMLDivElement | null = null;
const listeners = new Set<() => void>();

const setSlot = (el: HTMLDivElement | null) => {
    if (slot === el) return;
    slot = el;
    listeners.forEach((fn) => fn());
};

const subscribe = (fn: () => void) => {
    listeners.add(fn);
    return () => { listeners.delete(fn); };
};

/** Where the current page's header is drawn; rendered once by the dashboard layout. */
export const PageHeaderSlot = () => <div ref={setSlot} />;

/** Sets this page's header (title, description, actions) in the layout's header area. */
export const PageHeader = (props: PageHeaderProps) => {
    const target = useSyncExternalStore(subscribe, () => slot);
    return target ? createPortal(<Header {...props} />, target) : null;
};
