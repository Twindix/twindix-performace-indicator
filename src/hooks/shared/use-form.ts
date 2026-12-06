import { type FormEvent, useCallback, useRef, useState } from "react";

import { useFormErrors } from "./use-form-errors";
import type { FieldErrors, UseFormOptions } from "@/interfaces";

/**
 * One form pattern for the whole app: values, field errors (client and server), and the
 * submitting state, which the form owns so pages never pass loading in.
 */
export const useForm = <T extends object>({ initialValues, validate, onSubmit, onSuccess }: UseFormOptions<T>) => {
    const [values, setValues] = useState<T>(initialValues);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { setFieldErrors, clearError, clear: clearErrors, getError } = useFormErrors();

    const latest = useRef({ values, validate, onSubmit, onSuccess });
    latest.current = { values, validate, onSubmit, onSuccess };

    const setValue = useCallback(<K extends keyof T>(field: K, value: T[K]) => {
        setValues((prev) => ({ ...prev, [field]: value }));
        clearError(field as string);
    }, [clearError]);

    const reset = useCallback((next?: T) => {
        setValues(next ?? (typeof initialValues === "function" ? (initialValues as () => T)() : initialValues));
        clearErrors();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [clearErrors]);

    const submit = useCallback(async (e?: FormEvent) => {
        e?.preventDefault();
        const { values: current, validate: check, onSubmit: send, onSuccess: done } = latest.current;
        if (isSubmitting) return;
        const clientErrors = check?.(current) ?? {};
        if (Object.keys(clientErrors).length > 0) {
            const mapped: FieldErrors = {};
            for (const [field, message] of Object.entries(clientErrors)) if (message) mapped[field] = [message as string];
            setFieldErrors(mapped);
            return;
        }
        setIsSubmitting(true);
        try {
            const result = await send(current);
            if (result) done?.(result);
        } finally {
            setIsSubmitting(false);
        }
    }, [isSubmitting, setFieldErrors]);

    return { values, setValue, setValues, reset, submit, isSubmitting, getError, setFieldErrors, clearErrors };
};
