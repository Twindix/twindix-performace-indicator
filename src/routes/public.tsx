import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "@/hooks";
import { routesData } from "@/constants";

export const PublicRoute = () => {
    const { isAuthenticated } = useAuth();
    if (isAuthenticated) return <Navigate to={routesData.dashboard} replace />;
    return <Outlet />;
};
