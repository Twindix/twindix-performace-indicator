import { type KeyboardEvent, useCallback, useState } from "react";

/**
 * A text value edited in place: Enter saves, Escape cancels.
 * `onSave` returns truthy on success, which closes the editor.
 */
export const useInlineEdit = (onSave: (value: string) => Promise<unknown>) => {
    const [isEditing, setIsEditing] = useState(false);
    const [value, setValue] = useState("");
    const [isSaving, setIsSaving] = useState(false);

    const start = useCallback((initial = "") => { setValue(initial); setIsEditing(true); }, []);
    const cancel = useCallback(() => { setValue(""); setIsEditing(false); }, []);

    const save = useCallback(async () => {
        const trimmed = value.trim();
        if (!trimmed || isSaving) return;
        setIsSaving(true);
        try {
            if (await onSave(trimmed)) cancel();
        } finally {
            setIsSaving(false);
        }
    }, [value, isSaving, onSave, cancel]);

    const onKeyDown = useCallback((e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") { e.preventDefault(); save(); }
        else if (e.key === "Escape") cancel();
    }, [save, cancel]);

    return { isEditing, value, setValue, isSaving, canSave: !!value.trim(), start, cancel, save, onKeyDown };
};
