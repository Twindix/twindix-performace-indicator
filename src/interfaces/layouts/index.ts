import type { SidebarItemInterface } from "../constants";
import type { ReactNode } from "react";


export interface PageHeaderProps {
    title: string;
    description?: string;
    actions?: ReactNode;
    /** Shown above the title (e.g. a "Back" link). */
    top?: ReactNode;
}
/* from layouts/nav-item.tsx */
export interface NavItemProps {
    item: SidebarItemInterface;
    /** Icon-only (collapsed sidebar): the label moves into a tooltip. */
    collapsed?: boolean;
    /** Wrap disabled and collapsed items in a tooltip (desktop sidebar only). */
    withTooltip?: boolean;
    onNavigate?: () => void;
}

