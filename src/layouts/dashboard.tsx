import { Outlet } from "react-router-dom";

import { InitLoader } from "@/components";
import { useAppInit, useHeartbeat, useSettings } from "@/hooks";
import { useAppSelector } from "@/store";
import { cn } from "@/utils";

import { PageHeaderSlot } from "./page-header";
import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";
import { AppFooter } from "./app-footer";

export const DashboardLayout = () => {
    const isOpen = useAppSelector((state) => state.sidebar.isOpen);
    const [settings] = useSettings();
    const { isReady } = useAppInit();
    useHeartbeat(true);

    if (!isReady) return <InitLoader />;

    return (
        <div className="min-h-screen bg-background flex flex-col">
            <Sidebar />
            <div className={cn("transition-all duration-300 flex-1 flex flex-col", isOpen ? "ms-[var(--spacing-sidebar)]" : "ms-16", "max-lg:ms-0")}>
                <Topbar />
                <main className={cn("flex-1 flex flex-col transition-all", settings.compactView ? "p-2 sm:p-3" : "p-3 sm:p-6")}>
                    <PageHeaderSlot />
                    <Outlet />
                </main>
                <AppFooter className="border-t border-border py-4 px-6" />
            </div>
        </div>
    );
};
