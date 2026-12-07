import { KeyRound } from "lucide-react";

import { Button, Card, CardContent, CardTitle, PasswordInput } from "@/atoms";
import { FormField } from "@/components";
import { t } from "@/hooks";
import type { ChangePasswordCardProps } from "@/interfaces";

/** The profile page's "Change password" form: current password, then the new one twice. */
export const ChangePasswordCard = ({ form }: ChangePasswordCardProps) => {
    const { values, setValue, getError, submit, isSubmitting } = form;
    return (
        <Card>
            <CardContent className="p-6">
                <CardTitle icon={KeyRound} className="text-base mb-1">{t("Change password")}</CardTitle>
                <p className="text-xs text-text-muted mb-4">{t("Your other devices will be signed out.")}</p>
                <form onSubmit={(e) => { e.preventDefault(); submit(); }} className="space-y-4 max-w-md">
                    <FormField label={t("Current password")} htmlFor="current_password" error={getError("current_password")}>
                        <PasswordInput id="current_password" autoComplete="current-password" value={values.current_password} onChange={(e) => setValue("current_password", e.target.value)} />
                    </FormField>
                    <FormField label={t("New password")} htmlFor="new_password" error={getError("password")}>
                        <PasswordInput id="new_password" autoComplete="new-password" value={values.password} onChange={(e) => setValue("password", e.target.value)} />
                    </FormField>
                    <FormField label={t("Confirm new password")} htmlFor="confirm_password" error={getError("password_confirmation")}>
                        <PasswordInput id="confirm_password" autoComplete="new-password" value={values.password_confirmation} onChange={(e) => setValue("password_confirmation", e.target.value)} />
                    </FormField>
                    <Button type="submit" loading={isSubmitting}>{t("Change password")}</Button>
                </form>
            </CardContent>
        </Card>
    );
};
