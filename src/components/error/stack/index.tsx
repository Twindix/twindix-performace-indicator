import { AlertTriangle } from "lucide-react";

import { Button } from "@/atoms";
import { buttonsConstants, msgsConstants } from "@/constants";

import { ErrorScreen } from "../screen";
import type { StackErrorProps } from "@/interfaces";

export const StackError = ({ errorMessage }: StackErrorProps) => (
    <ErrorScreen
        variant="brand"
        icon={AlertTriangle}
        title={msgsConstants.stackErrorTitle}
        description={msgsConstants.stackErrorDescription}
        message={errorMessage}
        actions={
            <>
                <Button onClick={() => window.location.reload()}>{buttonsConstants.reload}</Button>
                <Button variant="outline" onClick={() => { window.location.href = "/"; }}>{buttonsConstants.goHome}</Button>
            </>
        }
    />
);
