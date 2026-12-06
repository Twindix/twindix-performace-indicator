import { AlertTriangle, RefreshCw } from "lucide-react";

import { Button } from "@/atoms";
import { buttonsConstants } from "@/constants/buttons";
import { t } from "@/hooks";

import { EmptyState } from "./empty-state";
import type { QueryBoundaryProps } from "@/interfaces";

/** Picks what a data section shows: skeleton while loading, retry on failure, empty state, or the content. */
export const QueryBoundary = ({ isLoading, skeleton, isError = false, onRetry, empty = false, emptyState, children }: QueryBoundaryProps) => {
    if (isLoading) return <>{skeleton}</>;
    if (isError && empty) {
        return (
            <EmptyState
                tone="error"
                icon={AlertTriangle}
                title={t("Couldn't load this")}
                description={t("Something went wrong. Please try again.")}
                action={onRetry && <Button variant="outline" size="sm" icon={RefreshCw} onClick={onRetry}>{t(buttonsConstants.tryAgain)}</Button>}
            />
        );
    }
    if (empty && emptyState) return <>{emptyState}</>;
    return <>{children}</>;
};
