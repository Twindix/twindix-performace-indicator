import { useCallback } from "react";

import type { PresenceStatus } from "@/interfaces";
import { runAction } from "@/lib/api";
import { authService } from "@/services";

import { useAuth } from "./use-auth";

/** The signed-in user's presence and setting it by hand (PUT /auth/me). Staying online is the heartbeat's job. */
export const usePresence = () => {
    const { user, onUpdateUser } = useAuth();
    const status: PresenceStatus = user?.presence_status === "offline" ? "offline" : "active";

    const updateStatus = useCallback(async (next: PresenceStatus) => {
        onUpdateUser({ presence_status: next });
        const updated = await runAction(() => authService.updateMeHandler({ presence_status: next }), { silent: true, context: "auth.presence" });
        if (updated) onUpdateUser(updated);
    }, [onUpdateUser]);

    return { status, updateStatus };
};
