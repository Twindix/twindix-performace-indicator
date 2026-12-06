import type { SettingRowProps } from "@/interfaces";

/** One preference: title and hint on the left, its control on the right. */
export const SettingRow = ({ title, description, icon: Icon, children }: SettingRowProps) => (
    <div className="flex items-center justify-between">
        <div>
            <p className={Icon ? "text-sm font-medium text-text-dark flex items-center gap-1.5" : "text-sm font-medium text-text-dark"}>
                {Icon && <Icon className="h-3.5 w-3.5 text-text-muted" />}
                {title}
            </p>
            <p className="text-xs text-text-muted">{description}</p>
        </div>
        {children}
    </div>
);
