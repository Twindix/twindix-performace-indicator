import { useState } from "react";

import { LOOKUP_CACHE_KEYS } from "@/constants";
import type { ProjectInterface } from "@/interfaces";
import { invalidateCachedList } from "@/hooks/shared/use-session-cached-list";
import { setActiveProject, useAppDispatch } from "@/store";

import { usePermissions } from "../permissions";
import { useCrudModals, useTarget } from "../shared";
import { useDeleteProject } from "./use-delete-project";
import { useProjectsList } from "./use-projects-list";
import { useRestoreProject } from "./use-restore-project";
import { useUpdateProject } from "./use-update-project";

/**
 * Everything the Projects page does: the list (or, for admins, the deleted projects), the
 * create/edit modal, status changes, delete (the backend asks first when needed), restore,
 * opening a project's sprints, and its members window.
 */
export const useProjectsPage = () => {
    const p = usePermissions();
    const dispatch = useAppDispatch();
    const [showDeleted, setShowDeleted] = useState(false);
    const list = useProjectsList({ deleted: showDeleted });
    const modals = useCrudModals<ProjectInterface>();
    const { updateHandler } = useUpdateProject();
    const { deleteHandler } = useDeleteProject();
    const { restoreHandler } = useRestoreProject();
    const [openedProject, setOpenedProject] = useState<ProjectInterface | null>(null);
    const membersOf = useTarget<ProjectInterface>();

    /** Pickers and the topbar read the lite list; keep it in step with changes here. */
    const refreshLookups = () => invalidateCachedList(LOOKUP_CACHE_KEYS.projectsLite);

    const onSaved = (project: ProjectInterface, created: boolean) => {
        if (created) list.prependProjectLocal(project);
        else list.patchProjectLocal(project);
        refreshLookups();
        modals.closeForm();
    };

    const remove = async (project: ProjectInterface) => {
        if (await deleteHandler(project.id)) {
            list.removeProjectLocal(project.id);
            refreshLookups();
        }
    };

    const restore = async (project: ProjectInterface) => {
        if (await restoreHandler(project.id)) {
            list.removeProjectLocal(project.id);
            refreshLookups();
        }
    };

    const changeStatus = async (project: ProjectInterface, status: ProjectInterface["status"]) => {
        const updated = await updateHandler(project.id, { status });
        if (updated) {
            list.patchProjectLocal(updated);
            refreshLookups();
        }
    };

    /** Keep the card's member count in step with adds and removes in the members window. */
    const setMemberCount = (count: number) => {
        if (membersOf.target) list.patchProjectLocal({ ...membersOf.target, member_count: count });
    };

    const openProject = (project: ProjectInterface) => {
        dispatch(setActiveProject(project.id));
        setOpenedProject(project);
    };

    return {
        ...list,
        ...modals,
        onSaved,
        remove,
        restore,
        changeStatus,
        showDeleted,
        toggleDeleted: () => setShowDeleted((v) => !v),
        openedProject,
        openProject,
        closeProject: () => setOpenedProject(null),
        membersProject: membersOf.target,
        openMembers: membersOf.open,
        closeMembers: membersOf.close,
        setMemberCount,
        canCreate: p.projects.create(),
        canEdit: p.projects.edit(),
        canDelete: p.projects.delete(),
        canRestore: p.projects.restore(),
    };
};
