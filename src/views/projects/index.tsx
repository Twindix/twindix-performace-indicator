import { Archive, ArrowLeft, FolderKanban, Plus } from "lucide-react";

import { Button } from "@/atoms";
import { EmptyState, Pagination, QueryBoundary } from "@/components";
import { PageHeader } from "@/layouts";
import { ProjectCard, ProjectFormModal, ProjectMembersModal } from "@/components/modules/projects";
import { ProjectsSkeleton } from "@/components/skeletons";
import { t, useProjectForm, useProjectMembers, useProjectsPage } from "@/hooks";
import { SprintsView } from "@/views/sprints";

export const ProjectsView = () => {
    const page = useProjectsPage();
    const form = useProjectForm({ editTarget: page.editTarget, isOpen: page.isFormOpen, onSaved: page.onSaved });
    const members = useProjectMembers(page.membersProject?.id, page.setMemberCount);

    if (page.openedProject) {
        return (
            <SprintsView
                headerTop={
                    <>
                        <Button variant="outline" size="sm" onClick={page.closeProject} icon={ArrowLeft}>
                            {t("Back to Projects")}
                        </Button>
                        <p className="mt-3 text-xs text-text-muted">
                            {t("Project")}: <span className="font-semibold text-text-dark">{page.openedProject.name}</span>
                        </p>
                    </>
                }
            />
        );
    }

    return (
        <div className="flex-1 flex flex-col">
            <PageHeader
                title={page.showDeleted ? t("Deleted Projects") : t("Projects")}
                description={t("Group your sprints into projects.")}
                actions={
                    <>
                        {page.canRestore && (
                            <Button size="sm" variant="outline" className="gap-1.5" icon={page.showDeleted ? ArrowLeft : Archive} onClick={page.toggleDeleted}>
                                {page.showDeleted ? t("Back to Projects") : t("Deleted Projects")}
                            </Button>
                        )}
                        {page.canCreate && !page.showDeleted && <Button size="sm" className="gap-1.5" icon={Plus} onClick={page.openCreate}>{t("Add Project")}</Button>}
                    </>
                }
            />

            <QueryBoundary
                isLoading={page.isLoading && page.projects.length === 0}
                skeleton={<ProjectsSkeleton />}
                isError={page.isError}
                onRetry={page.refetch}
                empty={page.projects.length === 0}
                emptyState={page.showDeleted
                    ? <EmptyState icon={Archive} title={t("No deleted projects")} description={t("Deleted projects show here and can be restored.")} />
                    : <EmptyState icon={FolderKanban} title={t("No projects yet")} description={t("Create your first project to start organizing sprints.")} />}
            >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {page.projects.map((project) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            canEdit={page.canEdit}
                            canDelete={page.canDelete}
                            onEdit={() => page.openEdit(project)}
                            onDelete={() => page.remove(project)}
                            onStatusChange={(status) => page.changeStatus(project, status)}
                            onOpenSprints={() => page.openProject(project)}
                            onOpenMembers={() => page.openMembers(project)}
                            isDeleted={page.showDeleted}
                            onRestore={page.canRestore ? () => page.restore(project) : undefined}
                        />
                    ))}
                </div>

                <Pagination meta={page.meta} onPageChange={page.setPage} onPerPageChange={page.setPerPage} isLoading={page.isLoading} />
            </QueryBoundary>

            <ProjectFormModal open={page.isFormOpen} onClose={page.closeForm} form={form} />
            <ProjectMembersModal project={page.membersProject} onClose={page.closeMembers} members={members} />
        </div>
    );
};
