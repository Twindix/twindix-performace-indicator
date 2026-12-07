import { Briefcase, Calendar, Mail, Pencil, Shield } from "lucide-react";

import { Button, Card, CardContent, InfoItem } from "@/atoms";
import { InlineInput, UserAvatar } from "@/components";
import { PageHeader } from "@/layouts";
import { ProfileSkeleton } from "@/components/skeletons";
import { ChangePasswordCard } from "@/components/modules/auth";
import { buttonsConstants } from "@/constants";
import { t, useAuth, useChangePasswordForm, usePermissions, useProfileName } from "@/hooks";
import { formatMonthYear } from "@/utils";

export const ProfileView = () => {
    const { user } = useAuth();
    const canEditProfile = usePermissions().auth.editProfile();
    const nameEdit = useProfileName();
    const passwordForm = useChangePasswordForm();

    if (!user) return <ProfileSkeleton />;

    return (
        <div>
            <PageHeader title={t("My Profile")} description={t("Your account details")} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:row-span-2">
                    <CardContent className="p-6 flex flex-col items-center text-center">
                        <UserAvatar initials={user.avatar_initials} className="h-20 w-20 sm:h-24 sm:w-24 mb-4" fallbackClassName="text-2xl font-bold" />

                        {nameEdit.isEditing ? (
                            <InlineInput edit={nameEdit} submitLabel={buttonsConstants.save} cancelVariant="outline" className="mt-1" inputClassName="text-xl font-bold text-center h-9" />
                        ) : (
                            <div className="flex items-center gap-2">
                                <h2 className="text-xl font-bold text-text-dark">{user.full_name}</h2>
                                {canEditProfile && (
                                    <Button variant="subtle" size="icon-xs" onClick={nameEdit.start} aria-label={t("Edit name")}>
                                        <Pencil className="h-4 w-4" />
                                    </Button>
                                )}
                            </div>
                        )}

                        <p className="text-sm text-primary font-medium mt-1">{user.role_label}</p>

                        <div className="w-full mt-6 space-y-3">
                            <InfoItem icon={Mail}>{user.email}</InfoItem>
                            <InfoItem icon={Briefcase}>{user.role_label}</InfoItem>
                            <InfoItem icon={Calendar}>{t("Joined")} {user.created_at ? formatMonthYear(user.created_at) : ""}</InfoItem>
                            <InfoItem icon={Shield}>{user.account_status}</InfoItem>
                        </div>
                    </CardContent>
                </Card>

                <div className="lg:col-span-2">
                    <ChangePasswordCard form={passwordForm} />
                </div>
            </div>
        </div>
    );
};
