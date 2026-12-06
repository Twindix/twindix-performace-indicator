import { apisData } from "@/constants";
import type { DashboardInterface } from "@/interfaces";
import { api } from "@/lib/api";

export const dashboardService = {
    /** Admins get the team view (`scope: "team"`), members their own numbers (`scope: "me"`). */
    getHandler: () => api.get<DashboardInterface>(apisData.analytics.dashboard),
};
