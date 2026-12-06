
import { Card, Logo } from "@/atoms";
import { appConstants } from "@/constants/app";
import { ERROR_SCREEN_TONES } from "@/constants/components/error-screen";
import { LogoSizeEnum } from "@/enums";
import { t } from "@/hooks/shared/use-settings";
import { cn } from "@/utils";
import type { ErrorScreenProps } from "@/interfaces";

export const ErrorScreen = ({
    icon: Icon,
    title,
    description,
    actions,
    tone = "error",
    variant = "card",
    code,
    message,
    fullScreen = true,
    showVersion = false,
}: ErrorScreenProps) => {
    const toneClasses = ERROR_SCREEN_TONES[tone];
    const messageBox = message && (
        <div className={cn("rounded-xl bg-muted p-4", variant === "brand" ? "max-w-md w-full" : "mb-6 text-start")}>
            <p className="text-xs font-mono text-error break-all">{message}</p>
        </div>
    );

    if (variant === "brand") {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background p-4">
                <Logo size={LogoSizeEnum.LG} />
                <Icon className={cn("size-12", toneClasses.icon)} />
                <div className="flex flex-col items-center gap-3">
                    <h1 className="text-gradient text-4xl font-bold">{title}</h1>
                    <p className="max-w-md text-center text-sm text-text-secondary">{description}</p>
                </div>
                {messageBox}
                <div className="flex gap-3">{actions}</div>
            </div>
        );
    }

    return (
        <div className={cn("flex items-center justify-center p-6", fullScreen ? "min-h-screen bg-background" : "min-h-[60vh]")}>
            <div className={cn("w-full max-w-lg text-center", fullScreen && "animate-fade-in-up")}>
                <Card variant="panel" className={cn(code && "sm:p-10")}>
                    <div className={code ? "mb-6" : undefined}>
                        <div className={cn("mx-auto flex items-center justify-center rounded-full", toneClasses.circle, code ? "h-20 w-20 mb-4" : "h-16 w-16 mb-6")}>
                            <Icon className={cn(toneClasses.icon, code ? "h-10 w-10" : "h-8 w-8")} />
                        </div>
                        {code && <h1 className={cn("text-6xl sm:text-7xl font-extrabold mb-2", toneClasses.code)}>{code}</h1>}
                    </div>
                    {code ? (
                        <h2 className="text-xl sm:text-2xl font-bold text-text-dark mb-2">{title}</h2>
                    ) : (
                        <h1 className="text-2xl font-bold text-text-dark mb-2">{title}</h1>
                    )}
                    <p className={cn("text-sm text-text-secondary", code ? "mb-8 max-w-sm mx-auto" : "mb-6")}>{description}</p>
                    {messageBox}
                    <div className={cn("flex gap-3 justify-center", code && "flex-col sm:flex-row")}>{actions}</div>
                    {showVersion && <p className="mt-8 text-[10px] text-text-muted">{t(appConstants.versionLabel)}</p>}
                </Card>
            </div>
        </div>
    );
};
