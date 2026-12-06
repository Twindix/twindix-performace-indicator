import { WifiOff } from "lucide-react";

import { Button } from "@/atoms";
import { buttonsConstants, msgsConstants } from "@/constants";

import { ErrorScreen } from "../screen";

export const NetworkError = () => (
    <ErrorScreen
        variant="brand"
        tone="muted"
        icon={WifiOff}
        title={msgsConstants.networkErrorTitle}
        description={msgsConstants.networkErrorDescription}
        actions={<Button onClick={() => window.location.reload()}>{buttonsConstants.tryAgain}</Button>}
    />
);
