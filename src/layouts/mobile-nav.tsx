import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Menu, X } from "lucide-react";

import { Logo } from "@/atoms";
import { appConstants } from "@/constants";
import { t, useSettings, useSidebarItems } from "@/hooks";
import { cn } from "@/utils";

import { NavItem } from "./nav-item";

export const MobileNav = () => {
    const [open, setOpen] = useState(false);
    useSettings();
    const navItems = useSidebarItems();

    // Lock body scroll when drawer is open
    useEffect(() => {
        if (open) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => { document.body.style.overflow = ""; };
    }, [open]);

    return (
        <div className="lg:hidden">
            <button onClick={() => setOpen(true)} className="p-2 rounded-lg hover:bg-accent transition-colors cursor-pointer">
                <Menu className="h-5 w-5 text-text-dark" />
            </button>

            {createPortal(
                <>
                    {/* Overlay */}
                    {open && (
                        <div className="fixed inset-0 z-[60] animate-fade-in lg:hidden" onClick={() => setOpen(false)}>
                            <div className="absolute inset-0 bg-black/40" />
                        </div>
                    )}

                    {/* Drawer */}
                    <div className={cn(
                        "fixed top-0 bottom-0 z-[70] w-[280px] bg-surface border-e border-border flex flex-col transition-transform duration-300 ease-in-out lg:hidden",
                        "left-0 rtl:left-auto rtl:right-0",
                        open ? "translate-x-0 rtl:translate-x-0" : "-translate-x-full rtl:translate-x-full",
                    )}>
                        {/* Header */}
                        <div className="flex h-14 items-center justify-between px-4 border-b border-border">
                            <Logo variant="mark" showText />
                            <button onClick={() => setOpen(false)} className="p-1.5 rounded-lg hover:bg-accent transition-colors cursor-pointer">
                                <X className="h-4 w-4 text-text-muted" />
                            </button>
                        </div>

                        {/* Nav */}
                        <nav className="flex-1 overflow-y-auto p-2 scrollbar-thin">
                            <ul className="flex flex-col gap-1">
                                {navItems.map((item) => <NavItem key={item.path} item={item} onNavigate={() => setOpen(false)} />)}
                            </ul>
                        </nav>

                        <div className="border-t border-border p-4">
                            <p className="text-[10px] text-text-muted text-center">{t(appConstants.versionLabel)}</p>
                        </div>
                    </div>
                </>,
                document.body,
            )}
        </div>
    );
};
