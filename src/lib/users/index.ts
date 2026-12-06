import { t } from "@/hooks/shared/use-settings";

import type { UserFormErrors, UserFormState } from "@/interfaces";

/** First letter of the first two words, upper-cased: "John Doe" → "JD". */
export const getInitials = (fullName: string): string =>
    fullName.trim().split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2);

/** Required-field check for the add-user form; returns one message per missing field. */
export const validateUserForm = (form: UserFormState): UserFormErrors => {
    const errors: UserFormErrors = {};
    if (!form.full_name.trim())  errors.full_name  = t("Required");
    if (!form.email.trim())      errors.email      = t("Required");
    if (!form.password.trim())   errors.password   = t("Required");
    return errors;
};

/** A user counts as deactivated when their account status is known and not "active" (members don't see others' status). */
export const isUserInactive = (user: { account_status?: string }): boolean =>
    user.account_status !== undefined && user.account_status !== "active";
