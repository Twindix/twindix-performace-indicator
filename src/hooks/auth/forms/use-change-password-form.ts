import { authConstants } from "@/constants";
import type { ChangePasswordPayloadInterface } from "@/interfaces";
import { runAction } from "@/lib/api";
import { authService } from "@/services";

import { t, useForm } from "../../shared";

const EMPTY: ChangePasswordPayloadInterface = { current_password: "", password: "", password_confirmation: "" };

/**
 * Change your own password on the profile page (`PUT /users/me/password`). This session stays signed in;
 * the others are signed out. A wrong current password comes back as 422 WRONG_PASSWORD.
 */
export const useChangePasswordForm = () => {
    const form = useForm<ChangePasswordPayloadInterface>({
        initialValues: EMPTY,
        validate: (v) => {
            const errors: Record<string, string> = {};
            if (!v.current_password) errors.current_password = t("Required");
            if (!v.password) errors.password = t("Required");
            else if (v.password === v.current_password) errors.password = t("The new password must be different from the current one");
            if (v.password_confirmation !== v.password) errors.password_confirmation = t("The passwords don't match");
            return errors;
        },
        onSubmit: (v) => runAction(async () => { await authService.changePasswordHandler(v); return true; }, {
            successMessage: authConstants.messages.passwordChanged,
            errorFallback: authConstants.errors.changePasswordFailed,
            onFieldErrors: (errors) => form.setFieldErrors(errors),
            context: "auth.changePassword",
        }),
        onSuccess: () => form.reset(),
    });
    return form;
};
