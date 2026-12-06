import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { API_ERROR_CODES, routesData } from "@/constants";
import { ApiError, getErrorMessage } from "@/lib/api";

import { useForm } from "../../shared";
import { useAuth } from "../use-auth";

/** Login form: email + password, server field errors under the fields, any other failure as one message. */
export const useLoginForm = () => {
    const { onLogin } = useAuth();
    const navigate = useNavigate();
    const [formError, setFormError] = useState("");

    const form = useForm({
        initialValues: { email: "", password: "" },
        onSubmit: async ({ email, password }) => {
            setFormError("");
            try {
                await onLogin(email, password, { onFieldErrors: form.setFieldErrors });
                return true;
            } catch (err) {
                // Field errors are already under the fields; anything else (e.g. INVALID_CREDENTIALS) shows as one message.
                if (!(err instanceof ApiError && err.code === API_ERROR_CODES.validationFailed)) setFormError(getErrorMessage(err));
                return false;
            }
        },
        onSuccess: () => navigate(routesData.dashboard),
    });

    return { ...form, formError };
};
