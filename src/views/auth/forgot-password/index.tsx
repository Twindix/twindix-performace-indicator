import { Link } from "react-router-dom";

import { Button, Input } from "@/atoms";
import { FormField } from "@/components";
import { authConstants, routesData } from "@/constants";
import { t, useForgotPasswordForm } from "@/hooks";

export const ForgotPasswordView = () => {
    const { values, setValue, getError, submit, isSubmitting, isSent } = useForgotPasswordForm();

    return (
        <div className="flex flex-col gap-4">
            {isSent ? (
                <p className="text-sm text-text-secondary text-center">{t(authConstants.messages.resetLinkSent)}</p>
            ) : (
                <form onSubmit={submit} className="flex flex-col gap-4">
                    <FormField label={t("Email")} htmlFor="email" error={getError("email")} className="flex flex-col gap-2 space-y-0">
                        <Input id="email" type="email" placeholder={t("Enter your email")} value={values.email} onChange={(e) => setValue("email", e.target.value)} required autoFocus />
                    </FormField>
                    <Button type="submit" loading={isSubmitting} className="w-full mt-2 h-11 text-base font-semibold">{t("Send reset link")}</Button>
                </form>
            )}
            <Link to={routesData.login} className="text-sm text-primary hover:underline text-center">{t("Back to sign in")}</Link>
        </div>
    );
};
