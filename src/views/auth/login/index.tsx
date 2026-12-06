import { Link } from "react-router-dom";

import { Alert, FormField } from "@/components";
import { routesData } from "@/constants";
import { DemoCredentials } from "@/components/modules/auth";
import { Button, Input, PasswordInput } from "@/atoms";
import { t, useLoginForm } from "@/hooks";

export const LoginView = () => {
    const { values, setValue, getError, submit, isSubmitting, formError } = useLoginForm();

    return (
        <>
            <form onSubmit={submit} className="flex flex-col gap-4">
                <FormField label={t("Email")} htmlFor="email" error={getError("email")} className="flex flex-col gap-2 space-y-0">
                    <Input id="email" type="email" placeholder={t("Enter your email")} value={values.email} onChange={(e) => setValue("email", e.target.value)} required autoFocus />
                </FormField>
                <FormField label={t("Password")} htmlFor="password" error={getError("password")} className="flex flex-col gap-2 space-y-0">
                    <PasswordInput id="password" placeholder={t("Enter your password")} value={values.password} onChange={(e) => setValue("password", e.target.value)} required />
                </FormField>

                <Link to={routesData.forgotPassword} className="text-xs text-primary hover:underline self-end -mt-2">{t("Forgot password?")}</Link>

                {formError && <Alert>{formError}</Alert>}

                <Button type="submit" loading={isSubmitting} className="w-full mt-2 h-11 text-base font-semibold">
                    {t("Sign In")}
                </Button>
            </form>

            <DemoCredentials />
        </>
    );
};
