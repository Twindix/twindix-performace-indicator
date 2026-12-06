import { useEffect } from "react";

import { t, useSettings } from "@/hooks";
import type { PageHeaderProps } from "@/interfaces";
import { cn } from "@/utils";

/** The page title row drawn by the dashboard layout; also sets the browser tab title. */
export const Header = ({ title, description, actions, top }: PageHeaderProps) => {
    const [settings] = useSettings();
    const compact = settings.compactView;

    useEffect(() => {
        document.title = `${t("Twindix")} ${t("Performance Indicator")} | ${title}`;
        return () => { document.title = `${t("Twindix")} ${t("Performance Indicator")}`; };
    }, [title]);

    return (
        <>
            {top && <div className="mb-4">{top}</div>}
            <div className={cn("flex flex-col sm:flex-row sm:items-start justify-between gap-3", compact ? "mb-3" : "mb-6")}>
                <div>
                    <h1 className={cn("font-bold text-text-dark", compact ? "text-lg" : "text-xl sm:text-2xl")}>{title}</h1>
                    {description && <p className={cn("text-text-secondary mt-1", compact ? "text-xs" : "text-xs sm:text-sm")}>{description}</p>}
                </div>
                {actions && <div className="flex items-center gap-2 flex-wrap">{actions}</div>}
            </div>
        </>
    );
};
