import { Outlet, useLocation } from "react-router-dom";

import { Card, Logo } from "@/atoms";
import { LanguageToggle, ThemeToggle } from "@/components";
import { AUTH_PAGE_SUBTITLES } from "@/constants";
import { LogoSizeEnum } from "@/enums";
import { t, useSettings } from "@/hooks";

import { AppFooter } from "./app-footer";

/** Shell of the signed-out pages: language/theme switches, the branded card, and the footer. The page fills the card. */
export const AuthLayout = () => {
    useSettings();
    const { pathname } = useLocation();

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
            <div className="flex-1 flex items-center justify-center w-full">
                <div className="w-full max-w-md">
                    <div className="flex items-center justify-center gap-1 mb-4">
                        <LanguageToggle />
                        <ThemeToggle />
                    </div>

                    <Card variant="panel">
                        <div className="flex flex-col items-center mb-8">
                            <Logo variant="mark" size={LogoSizeEnum.LG} className="mb-4" />
                            <h1 className="text-2xl font-bold text-text-dark">{t("Twindix Performance Indicator")}</h1>
                            <p className="text-sm text-text-secondary mt-1">{t(AUTH_PAGE_SUBTITLES[pathname] ?? AUTH_PAGE_SUBTITLES["/login"])}</p>
                        </div>
                        <Outlet />
                    </Card>
                </div>
            </div>
            <AppFooter className="py-4" />
        </div>
    );
};
