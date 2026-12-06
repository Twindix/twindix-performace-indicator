import { Link } from "react-router-dom";

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components";
import { t, useIsActiveRoute } from "@/hooks";
import { cn } from "@/utils";
import type { NavItemProps } from "@/interfaces";

/** One link in the sidebar or mobile menu, highlighted when it is the current page. */
export const NavItem = ({ item: { label, path, icon: Icon, disabled }, collapsed = false, withTooltip = false, onNavigate }: NavItemProps) => {
    const isActive = useIsActiveRoute()(path);
    const base = cn("flex items-center gap-3 rounded-[var(--radius-default)] px-3 py-2.5 text-sm font-medium", collapsed && "justify-center px-0");

    if (disabled) {
        const el = (
            <span className={cn(base, "text-text-muted cursor-not-allowed select-none", withTooltip ? "bg-muted/30" : "opacity-40")}>
                <Icon className="h-5 w-5 shrink-0" />
                {!collapsed && <span className="truncate">{t(label)}</span>}
            </span>
        );
        return (
            <li>
                {withTooltip ? (
                    <Tooltip>
                        <TooltipTrigger asChild>{el}</TooltipTrigger>
                        <TooltipContent side="right">{t(label)} — {t("Coming soon")}</TooltipContent>
                    </Tooltip>
                ) : el}
            </li>
        );
    }

    const link = (
        <Link
            to={path}
            onClick={onNavigate}
            className={cn(base, "transition-all duration-200", isActive ? "bg-primary-lighter text-primary-medium shadow-sm" : "text-text-secondary hover:bg-accent hover:text-text-dark")}
        >
            <Icon className="h-5 w-5 shrink-0" />
            {!collapsed && <span className="truncate">{t(label)}</span>}
        </Link>
    );

    return (
        <li>
            {withTooltip && collapsed ? (
                <Tooltip>
                    <TooltipTrigger asChild>{link}</TooltipTrigger>
                    <TooltipContent side="right">{t(label)}</TooltipContent>
                </Tooltip>
            ) : link}
        </li>
    );
};
