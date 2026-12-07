import { PowerOff, Trash2, Zap } from "lucide-react";

import { Badge, Card, CardContent } from "@/atoms";
import { ActionsMenu, UserAvatar } from "@/components";
import { ROLE_TIER_LABELS } from "@/constants";
import { t } from "@/hooks";
import { isUserInactive } from "@/lib/users";
import { cn } from "@/utils";
import type { UserRowProps } from "@/interfaces";

export const UserRow = ({ user, canEdit, onToggleActive, canDelete, onDelete, onOpen }: UserRowProps) => {
    const isInactive = isUserInactive(user);

    return (
        <Card className={cn("cursor-pointer hover:shadow-md transition-shadow", isInactive && "opacity-60")} onClick={onOpen}>
            <CardContent className="p-4">
                <div className="flex items-center gap-4">
                    <UserAvatar initials={user.avatar_initials} className="h-10 w-10 shrink-0" fallbackClassName="text-sm font-semibold" />
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                            <p className="text-sm font-semibold text-text-dark">{user.full_name}</p>
                            <Badge variant="outline" className="text-xs">{t(ROLE_TIER_LABELS[user.role_tier] ?? user.role_tier)}</Badge>
                            {isInactive && <Badge variant="error" className="text-xs">{t("Inactive")}</Badge>}
                        </div>
                        {user.email && <p className="text-xs text-text-muted mt-0.5">{user.email}</p>}
                    </div>
                    {/* Keep menu clicks from also opening the details window. */}
                    <div className="flex items-center gap-1 shrink-0" onClick={(e) => e.stopPropagation()}>
                        <ActionsMenu
                            contentClassName="w-44"
                            items={[
                                isInactive
                                    ? { label: "Activate", icon: Zap, iconClassName: "text-success", onSelect: onToggleActive, hidden: !canEdit }
                                    : { label: "Deactivate", icon: PowerOff, iconClassName: "text-warning", onSelect: onToggleActive, hidden: !canEdit },
                                { label: "Delete permanently", icon: Trash2, iconClassName: "text-error", onSelect: onDelete, hidden: !canDelete },
                            ]}
                        />
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};
