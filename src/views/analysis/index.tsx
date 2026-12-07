import { BarChart3, ShieldAlert } from "lucide-react";

import { Skeleton } from "@/atoms";
import { EmptyState, QueryBoundary, Tabs, TabsContent, TabsList, TabsTrigger } from "@/components";
import { AnalysisFilters, AnalysisSectionView } from "@/components/modules/analysis";
import { ANALYSIS_TABS } from "@/constants";
import { t, useAnalysisPage } from "@/hooks";
import { PageHeader } from "@/layouts";

export const AnalysisView = () => {
    const page = useAnalysisPage();
    const activeTab = ANALYSIS_TABS.find((tab) => tab.value === page.section);

    if (!page.isAdmin) {
        return (
            <div>
                <PageHeader title={t("Analysis")} />
                <EmptyState icon={ShieldAlert} title={t("Admins only")} description={t("The analysis page is available to admins.")} />
            </div>
        );
    }

    return (
        <div>
            <PageHeader title={t("Analysis")} description={t(activeTab?.description ?? "")} actions={<AnalysisFilters page={page} />} />

            <Tabs value={page.section} onValueChange={page.setSection}>
                <TabsList>
                    {ANALYSIS_TABS.map((tab) => <TabsTrigger key={tab.value} value={tab.value}>{t(tab.label)}</TabsTrigger>)}
                </TabsList>

                <TabsContent value={page.section}>
                    <QueryBoundary
                        isLoading={page.isLoading}
                        skeleton={<div className="grid grid-cols-2 lg:grid-cols-4 gap-3">{[...Array(8)].map((_, i) => <Skeleton key={i} className="h-24" />)}</div>}
                        isError={page.isError}
                        onRetry={page.refetch}
                        empty={!page.data}
                        emptyState={<EmptyState icon={BarChart3} title={t("No data")} description={t("Try a wider date range or fewer filters.")} />}
                    >
                        {page.data && <AnalysisSectionView data={page.data} />}
                    </QueryBoundary>
                </TabsContent>
            </Tabs>
        </div>
    );
};
