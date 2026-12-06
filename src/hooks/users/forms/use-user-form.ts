import { useEffect } from "react";

import type { UseUserFormArgs, UserFormState, UserInterface } from "@/interfaces";
import { EMPTY_USER_FORM } from "@/constants";
import { getInitials, validateUserForm } from "@/lib/users";

import { useForm } from "../../shared";
import { useUsersCreate } from "../use-users-create";

/** The add-user form. Initials default to the first letters of the name. */
export const useUserForm = ({ isOpen, onCreated }: UseUserFormArgs) => {
    const form = useForm<UserFormState>({
        initialValues: EMPTY_USER_FORM,
        validate: validateUserForm,
        onSubmit: (v) => create({
            full_name: v.full_name.trim(),
            email: v.email.trim(),
            password: v.password,
            role_label: v.role_label.trim() || undefined,
            role_tier: v.role_tier,
            avatar_initials: v.avatar_initials.trim() || getInitials(v.full_name),
        }),
        onSuccess: (user) => onCreated(user as UserInterface),
    });
    const { create } = useUsersCreate({ onFieldErrors: form.setFieldErrors });

    useEffect(() => {
        if (isOpen) form.reset();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isOpen]);

    return form;
};
