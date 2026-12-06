import { Badge } from "@/atoms";
import { METRIC_STATUS_BADGES } from "@/constants/status-badges";
import { t } from "@/hooks";
import type { StatusBadgeProps } from "@/interfaces";

/** A status shown as a coloured pill, driven by a config map from constants. */
export const StatusBadge = ({ status, config = METRIC_STATUS_BADGES, label, className }: StatusBadgeProps) => {
    const entry = config[status];
    return (
        <Badge variant={entry?.variant ?? "secondary"} className={className}>
            {label ?? t(entry?.label ?? status)}
        </Badge>
    );
};
