import { UserCog } from "lucide-react";

import { Input } from "@/atoms";
import { FormField, Modal, ModalActions, ModalContent, ModalHeader, ModalTitle, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components";
import { ROLE_TIER_LABELS } from "@/constants";
import type { RoleTier, UserFormModalProps } from "@/interfaces";
import { t } from "@/hooks";
import { cn } from "@/utils";

export const UserFormModal = ({ open, onClose, form, assignableRoles }: UserFormModalProps) => {
    const { values, setValue, getError, submit, isSubmitting } = form;
    const errorBorder = (field: string) => cn(getError(field) && "border-error");

    return (
        <Modal open={open} onOpenChange={(o) => { if (!o) onClose(); }}>
            <ModalContent className="max-w-lg">
                <ModalHeader>
                    <ModalTitle className="flex items-center gap-2">
                        <UserCog className="h-5 w-5 text-primary" />
                        {t("Add Team Member")}
                    </ModalTitle>
                </ModalHeader>

                <form onSubmit={submit}>
                    <div className="flex flex-col gap-4 py-2">
                        <div className="grid grid-cols-2 gap-4">
                            <FormField label={t("Full Name")} htmlFor="u-name" error={getError("full_name")} className="flex flex-col gap-1.5 space-y-0">
                                <Input id="u-name" value={values.full_name} onChange={(e) => setValue("full_name", e.target.value)} placeholder="John Doe" className={errorBorder("full_name")} />
                            </FormField>
                            <FormField label={t("Email")} htmlFor="u-email" error={getError("email")} className="flex flex-col gap-1.5 space-y-0">
                                <Input id="u-email" type="email" value={values.email} onChange={(e) => setValue("email", e.target.value)} placeholder="john@company.com" className={errorBorder("email")} />
                            </FormField>
                        </div>

                        <FormField label={t("Password")} htmlFor="u-password" error={getError("password")} className="flex flex-col gap-1.5 space-y-0">
                            <Input id="u-password" type="password" value={values.password} onChange={(e) => setValue("password", e.target.value)} placeholder="••••••••" className={errorBorder("password")} />
                        </FormField>

                        <div className="grid grid-cols-2 gap-4">
                            <FormField label={t("Role Title")} htmlFor="u-role-label" error={getError("role_label")} className="flex flex-col gap-1.5 space-y-0">
                                <Input id="u-role-label" value={values.role_label} onChange={(e) => setValue("role_label", e.target.value)} placeholder="Frontend Engineer" className={errorBorder("role_label")} />
                            </FormField>
                            <FormField label={t("Role Tier")} className="flex flex-col gap-1.5 space-y-0">
                                <Select value={values.role_tier} onValueChange={(v) => setValue("role_tier", v as RoleTier)}>
                                    <SelectTrigger><SelectValue /></SelectTrigger>
                                    <SelectContent>
                                        {assignableRoles.map((r) => <SelectItem key={r} value={r}>{t(ROLE_TIER_LABELS[r])}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                            </FormField>
                        </div>

                        <FormField label={<>{t("Avatar Initials")} <span className="text-text-muted text-xs">({t("optional")})</span></>} htmlFor="u-avatar" className="flex flex-col gap-1.5 space-y-0">
                            <Input id="u-avatar" value={values.avatar_initials} onChange={(e) => setValue("avatar_initials", e.target.value.toUpperCase().slice(0, 4))} placeholder="JD" maxLength={4} />
                        </FormField>
                    </div>

                    <ModalActions onCancel={onClose} submitLabel="Add Member" isSubmitting={isSubmitting} />
                </form>
            </ModalContent>
        </Modal>
    );
};
