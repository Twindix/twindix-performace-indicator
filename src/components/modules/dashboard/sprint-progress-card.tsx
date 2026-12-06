import { Card, CardContent, Badge } from "@/atoms";
import { t } from "@/hooks";
import type { SprintProgressCardProps } from "@/interfaces";

/** One active sprint's progress: done vs time elapsed, days left, and an at-risk flag. */
export const SprintProgressCard = ({ progress }: SprintProgressCardProps) => (
    <Card>
        <CardContent className="p-4 space-y-2">
            <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-text-dark truncate">{progress.sprint.name}</p>
                {progress.at_risk && <Badge variant="warning" className="text-[10px]">{t("At Risk")}</Badge>}
            </div>
            <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                <div className="h-full bg-success transition-all" style={{ width: `${progress.percent_done}%` }} />
            </div>
            <div className="flex items-center justify-between text-[11px] text-text-muted">
                <span>{progress.tasks_done} / {progress.tasks_total} {t("tasks")} · {progress.percent_done}%</span>
                <span>{progress.days_left} {t("days left")}</span>
            </div>
        </CardContent>
    </Card>
);
