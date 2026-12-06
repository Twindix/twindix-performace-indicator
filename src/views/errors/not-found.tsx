import { ArrowLeft, Home, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { Button } from "@/atoms";
import { ErrorScreen } from "@/components";
import { routesData } from "@/constants";
import { t } from "@/hooks";

export const NotFoundView = () => {
    const navigate = useNavigate();

    return (
        <ErrorScreen
            tone="primary"
            icon={Search}
            code="404"
            title={t("Page Not Found")}
            description={t("The page you're looking for doesn't exist or has been moved. Let's get you back on track.")}
            showVersion
            actions={
                <>
                    <Button onClick={() => navigate(-1)} variant="outline" icon={ArrowLeft}>{t("Go Back")}</Button>
                    <Button onClick={() => navigate(routesData.dashboard)} icon={Home}>{t("Go to Dashboard")}</Button>
                </>
            }
        />
    );
};
