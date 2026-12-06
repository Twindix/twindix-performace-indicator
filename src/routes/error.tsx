import { useRouteError } from "react-router-dom";
import { AlertTriangle, RefreshCw } from "lucide-react";

import { Button } from "@/atoms";
import { ErrorScreen } from "@/components";
import { t } from "@/hooks";

export const RouteError = () => {
    const error = useRouteError();
    return (
        <ErrorScreen
            fullScreen={false}
            icon={AlertTriangle}
            title={t("Something Went Wrong")}
            description={t("An unexpected error occurred while loading this page.")}
            message={error instanceof Error ? error.message : t("An unexpected error occurred")}
            actions={
                <>
                    <Button onClick={() => window.location.reload()} icon={RefreshCw}>{t("Reload Page")}</Button>
                    <Button variant="outline" onClick={() => { window.location.href = "/"; }}>{t("Go to Dashboard")}</Button>
                </>
            }
        />
    );
};
