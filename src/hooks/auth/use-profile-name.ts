import { useInlineEdit } from "../shared";
import { useAuth } from "./use-auth";
import { useUpdateMe } from "./use-update-me";

/** Editing the signed-in user's display name in place. */
export const useProfileName = () => {
    const { user, onUpdateUser } = useAuth();
    const { updateHandler } = useUpdateMe();

    const edit = useInlineEdit(async (fullName) => {
        const updated = await updateHandler({ full_name: fullName });
        if (updated) onUpdateUser(updated);
        return updated;
    });

    return { ...edit, start: () => edit.start(user?.full_name ?? "") };
};
