import { createBrowserRouter } from "react-router-dom";

import { routesData } from "@/constants";
import { AuthLayout, DashboardLayout } from "@/layouts";
import {
    AnalysisView,
    DashboardView,
    ForgotPasswordView,
    ResetPasswordView,
    LoginView,
    NotFoundView,
    ProfileView,
    ProjectsView,
    ServerErrorView,
    SettingsView,
    SprintsView,
    TasksView,
    UsersView,
} from "@/views";

import { RouteError } from "./error";
import { ProtectedRoute } from "./protected";
import { PublicRoute } from "./public";

export const router = createBrowserRouter([
    {
        element: <PublicRoute />,
        children: [
            {
                element: <AuthLayout />,
                children: [
                    { path: routesData.login, element: <LoginView /> },
                    { path: routesData.forgotPassword, element: <ForgotPasswordView /> },
                    { path: routesData.resetPassword, element: <ResetPasswordView /> },
                ],
            },
        ],
    },
    {
        element: <ProtectedRoute />,
        children: [
            {
                element: <DashboardLayout />,
                children: [
                    {
                        errorElement: <RouteError />,
                        children: [
                            { path: routesData.dashboard, element: <DashboardView /> },
                            { path: routesData.projects, element: <ProjectsView /> },
                            { path: routesData.sprints, element: <SprintsView /> },
                            { path: routesData.tasks, element: <TasksView /> },
                            { path: routesData.users, element: <UsersView /> },
                            { path: routesData.analysis, element: <AnalysisView /> },
                            { path: routesData.profile, element: <ProfileView /> },
                            { path: routesData.settings, element: <SettingsView /> },
                        ],
                    },
                ],
            },
        ],
    },
    { path: "/500", element: <ServerErrorView /> },
    { path: "*", element: <NotFoundView /> },
]);
