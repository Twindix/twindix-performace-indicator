import { useCallback, useState } from "react";

import { useTarget } from "./use-target";

/**
 * Modal state for a list page with create, edit and delete:
 * one form modal (create when `editTarget` is null) and one delete confirmation.
 */
export const useCrudModals = <T>() => {
    const [isCreating, setIsCreating] = useState(false);
    const { target: editTarget, open: openEditTarget, close: closeEditTarget } = useTarget<T>();
    const { target: deleteTarget, open: askDelete, close: closeDelete } = useTarget<T>();

    const openCreate = useCallback(() => { closeEditTarget(); setIsCreating(true); }, [closeEditTarget]);
    const openEdit = useCallback((item: T) => { setIsCreating(false); openEditTarget(item); }, [openEditTarget]);
    const closeForm = useCallback(() => { setIsCreating(false); closeEditTarget(); }, [closeEditTarget]);

    return {
        isFormOpen: isCreating || editTarget !== null,
        editTarget,
        openCreate,
        openEdit,
        closeForm,
        deleteTarget,
        askDelete,
        closeDelete,
    };
};
