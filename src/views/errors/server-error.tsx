import { Home, RefreshCw, ServerCrash } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { Button } from "@/atoms";
import { ErrorScreen } from "@/components";
import { routesData } from "@/constants";
import { t } from "@/hooks";

export const ServerErrorView = () => {
    const navigate = useNavigate();

    return (
        <ErrorScreen
            icon={ServerCrash}
            code="500"
            title={t("Server Error")}
            description={t("Something went wrong on our end. Our team has been notified and is working on a fix. Please try again shortly.")}
            showVersion
            actions={
                <>
                    <Button onClick={() => window.location.reload()} icon={RefreshCw}>{t("Try Again")}</Button>
                    <Button onClick={() => navigate(routesData.dashboard)} variant="outline" icon={Home}>{t("Go to Dashboard")}</Button>
                </>
            }
        />
    );
};
