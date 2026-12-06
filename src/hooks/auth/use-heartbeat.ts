import { useEffect } from "react";

import { SESSION_TIMING } from "@/constants";
import { runAction } from "@/lib/api";
import { authService } from "@/services";

/** Keeps the signed-in user "online": PATCH /auth/heartbeat now and every 1–2 minutes while the app is open. */
export const useHeartbeat = (enabled: boolean) => {
    useEffect(() => {
        if (!enabled) return;
        const beat = () => runAction(() => authService.heartbeatHandler(), { silent: true, context: "auth.heartbeat" });
        beat();
        const id = setInterval(beat, SESSION_TIMING.heartbeatIntervalMs);
        return () => clearInterval(id);
    }, [enabled]);
};
