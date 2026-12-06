import { History } from "lucide-react";

import { Skeleton } from "@/atoms";
import { UserAvatar } from "@/components";
import { TASK_EVENT_LABELS, TASK_EVENT_REASONS } from "@/constants";
import { t } from "@/hooks";
import type { TaskHistoryProps } from "@/interfaces";
import { formatDateTime } from "@/utils";

const show = (value: unknown) => (value === null || value === undefined || value === "" ? "—" : String(value));

/** What happened to a task, newest first (`GET /tasks/{id}/history`). */
export const TaskHistory = ({ events, isLoading }: TaskHistoryProps) => {
    if (isLoading) {
        return (
            <div className="space-y-2">
                {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-10 w-full" />)}
            </div>
        );
    }
    if (events.length === 0) return <p className="text-xs text-text-muted italic">{t("No history yet")}</p>;

    return (
        <ol className="space-y-2">
            {events.map((event) => (
                <li key={event.id} className="rounded-lg bg-muted px-3 py-2">
                    <div className="flex items-center gap-2 text-xs">
                        {event.user ? (
                            <UserAvatar initials={event.user.avatar_initials} name={event.user.full_name} className="h-5 w-5" fallbackClassName="text-[8px]" nameClassName="text-xs" />
                        ) : (
                            <span className="flex items-center gap-1 font-medium text-text-dark"><History className="h-3.5 w-3.5" />{t("System")}</span>
                        )}
                        <span className="text-text-secondary">{t(TASK_EVENT_LABELS[event.type] ?? event.type)}</span>
                        <span className="ms-auto text-text-muted">{formatDateTime(event.created_at)}</span>
                    </div>
                    {event.reason && <p className="text-xs text-text-muted mt-1">{t(TASK_EVENT_REASONS[event.reason] ?? event.reason)}</p>}
                    {event.changes && Object.keys(event.changes).length > 0 && (
                        <ul className="mt-1 space-y-0.5">
                            {Object.entries(event.changes).map(([field, change]) => (
                                <li key={field} className="text-xs text-text-secondary">
                                    <span className="font-medium text-text-dark">{field}</span>: {show(change.from)} → {show(change.to)}
                                </li>
                            ))}
                        </ul>
                    )}
                </li>
            ))}
        </ol>
    );
};
