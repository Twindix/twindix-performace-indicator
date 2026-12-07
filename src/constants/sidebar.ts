import { BarChart3, FolderKanban, LayoutDashboard, ListChecks, Settings, UserCog } from "lucide-react";

import { routesData } from "./routes";
import type { SidebarItemInterface } from "@/interfaces";

export const sidebarItems: SidebarItemInterface[] = [
    { label: "Dashboard", path: routesData.dashboard, icon: LayoutDashboard },
    { label: "Projects", path: routesData.projects, icon: FolderKanban },
    { label: "Tasks", path: routesData.tasks, icon: ListChecks },
    { label: "Analysis", path: routesData.analysis, icon: BarChart3, adminOnly: true },
    { label: "Users", path: routesData.users, icon: UserCog },
    { label: "Settings", path: routesData.settings, icon: Settings },
];
