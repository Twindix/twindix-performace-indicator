import { useState } from "react";

import { authConstants } from "@/constants";
import { runAction } from "@/lib/api";
import { authService } from "@/services";

import { t, useForm } from "../../shared";

/** `POST /auth/forgot-password`. The answer is the same whether or not the email exists. */
export const useForgotPasswordForm = () => {
    const [isSent, setIsSent] = useState(false);
    const form = useForm({
        initialValues: { email: "" },
        validate: (v) => (v.email.trim() ? {} : { email: t("Required") }),
        onSubmit: ({ email }) => runAction(async () => { await authService.forgotPasswordHandler(email.trim()); return true; }, {
            successMessage: authConstants.messages.resetLinkSent,
            errorFallback: authConstants.errors.forgotFailed,
            onFieldErrors: (errors) => form.setFieldErrors(errors),
            context: "auth.forgot",
        }),
        onSuccess: () => setIsSent(true),
    });
    return { ...form, isSent };
};
