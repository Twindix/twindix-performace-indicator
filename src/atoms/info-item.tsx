
import { cn } from "@/utils";
import type { InfoItemProps } from "@/interfaces";

/** An icon with a value, optionally captioned: the detail rows on Profile and Task detail. */
export const InfoItem = ({ icon: Icon, label, children, className }: InfoItemProps) => (
    <div className={cn(label ? "flex items-center gap-2" : "flex items-center gap-3 text-sm text-text-secondary", className)}>
        <Icon className="h-4 w-4 text-text-muted shrink-0" />
        {label ? (
            <div>
                <p className="text-xs text-text-muted">{label}</p>
                {children}
            </div>
        ) : (
            <span>{children}</span>
        )}
    </div>
);
