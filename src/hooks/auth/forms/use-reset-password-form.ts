import { useNavigate, useSearchParams } from "react-router-dom";

import { authConstants, routesData } from "@/constants";
import { runAction } from "@/lib/api";
import { authService } from "@/services";

import { t, useForm } from "../../shared";

/**
 * The /reset-password page: `token` and `email` come from the emailed link; the user types the
 * new password twice. All sessions are signed out, so it ends on the login page.
 */
export const useResetPasswordForm = () => {
    const navigate = useNavigate();
    const [params] = useSearchParams();
    const token = params.get("token") ?? "";
    const email = params.get("email") ?? "";

    const form = useForm({
        initialValues: { password: "", password_confirmation: "" },
        validate: (v) => {
            const errors: Record<string, string> = {};
            if (!v.password) errors.password = t("Required");
            if (v.password_confirmation !== v.password) errors.password_confirmation = t("The passwords don't match");
            return errors;
        },
        onSubmit: (v) => runAction(async () => { await authService.resetPasswordHandler({ email, token, ...v }); return true; }, {
            successMessage: authConstants.messages.passwordReset,
            errorFallback: authConstants.errors.resetFailed,
            onFieldErrors: (errors) => form.setFieldErrors(errors),
            context: "auth.reset",
        }),
        onSuccess: () => navigate(routesData.login),
    });

    return { ...form, email, hasLink: !!token && !!email };
};
