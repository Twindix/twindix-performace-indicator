import { ChevronLeft } from "lucide-react";

import { Logo } from "@/atoms";
import { TooltipProvider } from "@/components";
import { appConstants } from "@/constants";
import { t, useSettings, useSidebarItems } from "@/hooks";
import { toggleSidebar, useAppDispatch, useAppSelector } from "@/store";
import { cn } from "@/utils";

import { NavItem } from "./nav-item";

export const Sidebar = () => {
    const dispatch = useAppDispatch();
    const isOpen = useAppSelector((state) => state.sidebar.isOpen);
    useSettings();
    const navItems = useSidebarItems();

    return (
        <aside className={cn("fixed inset-inline-start-0 top-0 z-40 flex h-screen flex-col border-e border-border bg-surface transition-all duration-300", isOpen ? "w-[var(--spacing-sidebar)]" : "w-16", "max-lg:hidden")}>
            <div className="flex h-16 items-center border-b border-border px-4">
                <Logo variant="mark" showText={isOpen} />
            </div>

            <button onClick={() => dispatch(toggleSidebar())} className="absolute top-7 -end-3.5 z-50 flex h-7 w-7 items-center justify-center rounded-full border border-border bg-surface shadow-md text-text-muted hover:text-text-dark hover:bg-accent transition-colors cursor-pointer">
                <ChevronLeft className={cn("h-4 w-4 transition-transform", !isOpen ? "rotate-180 rtl:rotate-0" : "rtl:rotate-180")} />
            </button>

            <nav className="flex-1 overflow-y-auto p-2 scrollbar-thin">
                <TooltipProvider delayDuration={0}>
                    <ul className="flex flex-col gap-1">
                        {navItems.map((item) => <NavItem key={item.path} item={item} collapsed={!isOpen} withTooltip />)}
                    </ul>
                </TooltipProvider>
            </nav>

            {isOpen && (
                <div className="border-t border-border p-4">
                    <p className="text-[10px] text-text-muted text-center">{t(appConstants.versionLabel)}</p>
                </div>
            )}
        </aside>
    );
};
