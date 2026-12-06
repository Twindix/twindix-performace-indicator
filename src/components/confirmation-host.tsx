import { answerConfirmation } from "@/lib/api/confirm";
import { closeConfirmation, useAppDispatch, useAppSelector } from "@/store";
import { t } from "@/hooks";

import { ConfirmModal } from "./confirm-modal";

/** Shows the backend's "are you sure?" warnings (409 CONFIRMATION_REQUIRED) for the whole app. */
export const ConfirmationHost = () => {
    const dispatch = useAppDispatch();
    const request = useAppSelector((state) => state.confirmation.request);

    const answer = (ok: boolean) => {
        dispatch(closeConfirmation());
        answerConfirmation(ok);
    };

    return (
        <ConfirmModal open={!!request} onOpenChange={(open) => { if (!open) answer(false); }} title={t("Are you sure?")} onConfirm={() => answer(true)}>
            {request?.message}
        </ConfirmModal>
    );
};
