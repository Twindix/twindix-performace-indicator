import { Briefcase, Calendar, Clock, FolderKanban, Mail, PowerOff, RefreshCw, Shield, Trash2, Zap } from "lucide-react";

import { Badge, Button, InfoItem, Skeleton } from "@/atoms";
import { Alert, FormField, Modal, ModalContent, ModalHeader, ModalTitle, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, UserAvatar } from "@/components";
import { buttonsConstants, ROLE_TIER_LABELS, ROLE_TIERS } from "@/constants";
import { t } from "@/hooks";
import type { RoleTier, UserDetailModalProps } from "@/interfaces";
import { isUserInactive } from "@/lib/users";
import { formatDate, formatDateTime } from "@/utils";

/** One user's details (`GET /users/{id}`), with the admin's role and activation controls. */
export const UserDetailModal = ({ summary, user, isError, onRetry, onClose, canChangeRole, onChangeRole, isChangingRole, canToggleActive, onToggleActive, canDelete, onDelete, isDeleting }: UserDetailModalProps) => {
    // Open only while a user is selected; ignore details still in memory from a previous user.
    if (!summary) return null;
    const details = user?.id === summary.id ? user : null;
    const shown = details ?? summary;
    const isInactive = isUserInactive(shown);

    return (
        <Modal open onOpenChange={(open) => { if (!open) onClose(); }}>
            <ModalContent className="max-w-md">
                <ModalHeader>
                    <div className="flex items-center gap-3">
                        <UserAvatar initials={shown.avatar_initials} className="h-12 w-12" fallbackClassName="text-base font-semibold" />
                        <div className="min-w-0">
                            <ModalTitle className="truncate">{shown.full_name}</ModalTitle>
                            <div className="flex items-center gap-2 mt-1">
                                <Badge variant="outline" className="text-xs">{t(ROLE_TIER_LABELS[shown.role_tier] ?? shown.role_tier)}</Badge>
                                {isInactive && <Badge variant="error" className="text-xs">{t("Inactive")}</Badge>}
                            </div>
                        </div>
                    </div>
                </ModalHeader>

                {/* The row only has a summary: wait for the full details before showing them. */}
                {!details ? (
                    isError ? (
                        <div className="mt-4 flex items-center justify-between gap-3">
                            <Alert>{t("Couldn't load this")}</Alert>
                            <Button variant="outline" size="sm" icon={RefreshCw} onClick={onRetry}>{t(buttonsConstants.tryAgain)}</Button>
                        </div>
                    ) : (
                        <div className="space-y-3 mt-4">{[...Array(5)].map((_, i) => <Skeleton key={i} className="h-5 w-2/3" />)}</div>
                    )
                ) : (
                    <div className="space-y-3 mt-4">
                        {shown.email && <InfoItem icon={Mail}>{shown.email}</InfoItem>}
                        {details?.role_label && <InfoItem icon={Briefcase}>{details.role_label}</InfoItem>}
                        {details?.presence_status && <InfoItem icon={Shield}>{t(details.presence_status === "active" ? "Active" : "Offline")}</InfoItem>}
                        {details?.last_seen_at && <InfoItem icon={Clock}>{t("Last seen")} {formatDateTime(details.last_seen_at)}</InfoItem>}
                        {shown.projects_count !== undefined && <InfoItem icon={FolderKanban}>{shown.projects_count} {t("projects")}</InfoItem>}
                        {details?.created_at && <InfoItem icon={Calendar}>{t("Joined")} {formatDate(details.created_at)}</InfoItem>}
                    </div>
                )}

                {(canChangeRole || canToggleActive || canDelete) && (
                    <div className="mt-6 pt-4 border-t border-border space-y-4">
                        {canChangeRole && (
                            <FormField label={t("Role")} htmlFor="user-role">
                                <Select value={shown.role_tier} onValueChange={(v) => onChangeRole(v as RoleTier)} disabled={isChangingRole}>
                                    <SelectTrigger id="user-role"><SelectValue /></SelectTrigger>
                                    <SelectContent>
                                        {ROLE_TIERS.map((r) => <SelectItem key={r} value={r}>{t(ROLE_TIER_LABELS[r])}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                            </FormField>
                        )}
                        {canToggleActive && (
                            <Button variant={isInactive ? "outline" : "ghost-destructive"} className="w-full" icon={isInactive ? Zap : PowerOff} onClick={onToggleActive}>
                                {isInactive ? t("Activate") : t("Deactivate")}
                            </Button>
                        )}
                        {canDelete && (
                            <Button variant="ghost-destructive" className="w-full" icon={Trash2} onClick={onDelete} disabled={isDeleting}>
                                {t("Delete permanently")}
                            </Button>
                        )}
                    </div>
                )}
            </ModalContent>
        </Modal>
    );
};
