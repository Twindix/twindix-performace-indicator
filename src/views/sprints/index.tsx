import { Plus, Target } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/atoms";
import { EmptyState, Pagination, QueryBoundary } from "@/components";
import { PageHeader } from "@/layouts";
import { CompleteSprintModal, SprintCard, SprintFormModal, SprintMembersModal } from "@/components/modules/sprints";
import { SprintsSkeleton } from "@/components/skeletons";
import { t, useSprintForm, useSprintMembers, useSprintsPage } from "@/hooks";

export const SprintsView = ({ headerTop }: { headerTop?: ReactNode }) => {
    const page = useSprintsPage();
    const form = useSprintForm({ editTarget: page.editTarget, isOpen: page.isFormOpen, onSaved: page.onSaved });
    const members = useSprintMembers(page.membersSprint?.id);

    return (
        <div className="flex-1 flex flex-col">
            <PageHeader
                top={headerTop}
                title={t("Sprints")}
                description={t("Manage sprints and activate the current one.")}
                actions={page.canCreate && (
                    <Button size="sm" className="gap-1.5" icon={Plus} onClick={page.openCreate} disabled={!page.hasProject} title={!page.hasProject ? t("Pick a project first") : undefined}>
                        {t("Add Sprint")}
                    </Button>
                )}
            />

            <QueryBoundary
                isLoading={page.isLoading && page.sprints.length === 0}
                skeleton={<SprintsSkeleton />}
                isError={page.isError}
                onRetry={page.refetch}
                empty={page.sprints.length === 0}
                emptyState={<EmptyState icon={Target} title={t("No sprints yet")} description={t("Create your first sprint to start planning work.")} />}
            >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {page.sprints.map((sprint) => (
                        <SprintCard
                            key={sprint.id}
                            sprint={sprint}
                            canEdit={page.canEdit}
                            canActivate={page.canActivate}
                            canComplete={page.canComplete}
                            canDelete={page.canDelete}
                            onEdit={() => page.openEdit(sprint)}
                            onActivate={() => page.activate(sprint)}
                            onComplete={() => page.openComplete(sprint)}
                            onDelete={() => page.remove(sprint)}
                            onOpenTasks={() => page.openTasks(sprint)}
                            onOpenMembers={() => page.openMembers(sprint)}
                        />
                    ))}
                </div>

                <Pagination meta={page.meta} onPageChange={page.setPage} onPerPageChange={page.setPerPage} isLoading={page.isLoading} />
            </QueryBoundary>

            <SprintFormModal open={page.isFormOpen} onClose={page.closeForm} form={form} />
            <SprintMembersModal sprint={page.membersSprint} onClose={page.closeMembers} members={members} />

            <CompleteSprintModal
                sprint={page.completingSprint}
                onClose={page.closeComplete}
                carryOverTo={page.carryOverTo}
                onCarryOverChange={page.setCarryOverTo}
                options={page.carryOverOptions}
                onConfirm={page.confirmComplete}
                isLoading={page.isCompleting}
            />
        </div>
    );
};
