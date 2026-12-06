import { Link } from "react-router-dom";

import { Button, PasswordInput } from "@/atoms";
import { Alert, FormField } from "@/components";
import { routesData } from "@/constants";
import { t, useResetPasswordForm } from "@/hooks";

export const ResetPasswordView = () => {
    const { values, setValue, getError, submit, isSubmitting, email, hasLink } = useResetPasswordForm();

    if (!hasLink) {
        return (
            <div className="flex flex-col gap-4">
                <Alert>{t("This reset link is incomplete. Ask for a new one.")}</Alert>
                <Link to={routesData.forgotPassword} className="text-sm text-primary hover:underline text-center">{t("Forgot password?")}</Link>
            </div>
        );
    }

    return (
        <form onSubmit={submit} className="flex flex-col gap-4">
            <p className="text-sm text-text-secondary text-center">{email}</p>
            <FormField label={t("New password")} htmlFor="password" error={getError("password") ?? getError("token") ?? getError("email")} className="flex flex-col gap-2 space-y-0">
                <PasswordInput id="password" value={values.password} onChange={(e) => setValue("password", e.target.value)} required autoFocus />
            </FormField>
            <FormField label={t("Confirm new password")} htmlFor="password_confirmation" error={getError("password_confirmation")} className="flex flex-col gap-2 space-y-0">
                <PasswordInput id="password_confirmation" value={values.password_confirmation} onChange={(e) => setValue("password_confirmation", e.target.value)} required />
            </FormField>
            <Button type="submit" loading={isSubmitting} className="w-full mt-2 h-11 text-base font-semibold">{t("Reset password")}</Button>
            <Link to={routesData.login} className="text-sm text-primary hover:underline text-center">{t("Back to sign in")}</Link>
        </form>
    );
};
