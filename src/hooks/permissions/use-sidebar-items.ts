import { sidebarItems } from "@/constants";

import { usePermissions } from "./use-permissions";

/** The sidebar links this user may see (admin-only items hidden from members). */
export const useSidebarItems = () => {
    const isAdmin = usePermissions().role === "admin";
    return sidebarItems.filter((item) => !item.adminOnly || isAdmin);
};
