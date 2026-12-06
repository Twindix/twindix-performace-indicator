import { Activity } from "lucide-react";

import { LOGO_MARK_BOX_CLASSES, LOGO_MARK_ICON_CLASSES, LOGO_WORDMARK_ICON_CLASSES, LOGO_WORDMARK_TEXT_CLASSES } from "@/constants/components/logo";
import { LogoSizeEnum } from "@/enums";
import { t } from "@/hooks/shared/use-settings";
import { cn } from "@/utils";
import type { LogoProps } from "@/interfaces";

export const Logo = ({ size = LogoSizeEnum.MD, variant = "wordmark", showText = false, className }: LogoProps) => {
    if (variant === "mark") {
        return (
            <div className={cn("flex items-center gap-3", className)}>
                <div className={cn("flex shrink-0 items-center justify-center bg-primary text-primary-foreground", LOGO_MARK_BOX_CLASSES[size])}>
                    <Activity className={LOGO_MARK_ICON_CLASSES[size]} />
                </div>
                {showText && (
                    <div className="flex flex-col overflow-hidden">
                        <span className="text-sm font-bold text-text-dark truncate">{t("Twindix")}</span>
                        <span className="text-[10px] text-text-muted truncate">{t("Performance Indicator")}</span>
                    </div>
                )}
            </div>
        );
    }

    return (
        <div className={cn("flex items-center font-bold text-primary", LOGO_WORDMARK_TEXT_CLASSES[size], className)}>
            <div className={cn("rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-black shrink-0", LOGO_WORDMARK_ICON_CLASSES[size])}>
                T
            </div>
            <span>Twindix</span>
        </div>
    );
};
