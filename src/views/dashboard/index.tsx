import { Target, TrendingUp } from "lucide-react";

import { Badge, Card, CardContent, CardHeader, CardTitle } from "@/atoms";
import { EmptyState, QueryBoundary, ScoreGauge } from "@/components";
import { MetricBox, SprintProgressCard } from "@/components/modules/dashboard";
import { DashboardSkeleton } from "@/components/skeletons";
import { t, useDashboard, useSettings } from "@/hooks";
import { PageHeader } from "@/layouts";
import { cn } from "@/utils";

export const DashboardView = () => {
    const [settings] = useSettings();
    const compact = settings.compactView;
    const { data, isTeam, boxes, sprints, mainSprint, isLoading, isError, refetch } = useDashboard();

    return (
        <div>
            <PageHeader
                title={t("Dashboard")}
                description={isTeam ? t("How the team's work is going") : t("Your tasks and how they're going")}
            />

            <QueryBoundary isLoading={isLoading} skeleton={<DashboardSkeleton />} isError={isError} onRetry={refetch} empty={!data}>
                <div className={cn("grid grid-cols-1 lg:grid-cols-3 stagger-children", compact ? "gap-3" : "gap-6")}>
                    <Card>
                        <CardHeader>
                            <CardTitle icon={TrendingUp}>{mainSprint ? mainSprint.sprint.name : t("Sprint Progress")}</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col items-center gap-4">
                            {mainSprint ? (
                                <>
                                    <ScoreGauge score={Math.round(mainSprint.percent_done)} size="lg" label={t("Done")} />
                                    {mainSprint.at_risk
                                        ? <Badge variant="warning">{t("At Risk")}</Badge>
                                        : <Badge variant="success">{t("On Track")}</Badge>}
                                </>
                            ) : (
                                <EmptyState icon={Target} title={t("No active sprint")} description={t("Progress shows here once a sprint is active.")} />
                            )}
                        </CardContent>
                    </Card>

                    <div className={cn("lg:col-span-2 grid grid-cols-2 sm:grid-cols-3 content-start stagger-children", compact ? "gap-2" : "gap-3")}>
                        {boxes.map((box) => <MetricBox key={box.label} label={t(box.label)} value={box.value} suffix={box.suffix} />)}
                    </div>
                </div>

                {sprints.length > 1 && (
                    <div className={cn("grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3", compact ? "gap-2 mt-3" : "gap-3 mt-6")}>
                        {sprints.slice(1).map((progress) => <SprintProgressCard key={progress.sprint.id} progress={progress} />)}
                    </div>
                )}
            </QueryBoundary>
        </div>
    );
};
