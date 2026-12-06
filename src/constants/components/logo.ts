import { LogoSizeEnum } from "@/enums";

export const LOGO_WORDMARK_TEXT_CLASSES: Record<LogoSizeEnum, string> = {
    [LogoSizeEnum.SM]: "text-base gap-1.5",
    [LogoSizeEnum.MD]: "text-xl gap-2",
    [LogoSizeEnum.LG]: "text-3xl gap-3",
};

export const LOGO_WORDMARK_ICON_CLASSES: Record<LogoSizeEnum, string> = {
    [LogoSizeEnum.SM]: "h-5 w-5",
    [LogoSizeEnum.MD]: "h-7 w-7",
    [LogoSizeEnum.LG]: "h-10 w-10",
};

export const LOGO_MARK_BOX_CLASSES: Record<LogoSizeEnum, string> = {
    [LogoSizeEnum.SM]: "h-9 w-9 rounded-[var(--radius-default)]",
    [LogoSizeEnum.MD]: "h-9 w-9 rounded-[var(--radius-default)]",
    [LogoSizeEnum.LG]: "h-14 w-14 rounded-2xl shadow-md",
};

export const LOGO_MARK_ICON_CLASSES: Record<LogoSizeEnum, string> = {
    [LogoSizeEnum.SM]: "h-5 w-5",
    [LogoSizeEnum.MD]: "h-5 w-5",
    [LogoSizeEnum.LG]: "h-7 w-7",
};

