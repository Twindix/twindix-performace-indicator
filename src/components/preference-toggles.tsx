import { Globe, Moon, Sun } from "lucide-react";
import { forwardRef } from "react";

import { Button } from "@/atoms";
import { t, useLanguage, useTheme } from "@/hooks";
import { cn } from "@/utils";
import type { ToggleProps } from "@/interfaces";

/** Switches English ↔ Arabic. "compact" shows ع/EN only (topbar); otherwise a globe with عربي/EN (login). */
export const LanguageToggle = forwardRef<HTMLButtonElement, ToggleProps & { compact?: boolean }>(({ compact = false, className, ...props }, ref) => {
    const { isArabic, toggleLanguage } = useLanguage();
    return (
        <Button
            ref={ref}
            variant="ghost"
            size="sm"
            onClick={toggleLanguage}
            className={cn("h-9", compact ? "px-2 text-xs font-bold tracking-wide" : "gap-1.5 text-xs font-semibold px-3", className)}
            aria-label={isArabic ? t("English") : t("Arabic")}
            {...props}
        >
            {!compact && <Globe className="h-4 w-4" />}
            {isArabic ? "EN" : compact ? "ع" : "عربي"}
        </Button>
    );
});
LanguageToggle.displayName = "LanguageToggle";

/** Switches dark ↔ light. */
export const ThemeToggle = forwardRef<HTMLButtonElement, ToggleProps>(({ className, ...props }, ref) => {
    const { isDarkMode, onToggleTheme } = useTheme();
    return (
        <Button
            ref={ref}
            variant="ghost"
            size="icon"
            onClick={onToggleTheme}
            className={cn("h-9 w-9", className)}
            aria-label={isDarkMode ? t("Light") : t("Dark")}
            {...props}
        >
            {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>
    );
});
ThemeToggle.displayName = "ThemeToggle";
