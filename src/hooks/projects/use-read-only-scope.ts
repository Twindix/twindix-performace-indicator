import { READ_ONLY_STATUSES } from "@/constants";
import { useAppSelector } from "@/store";

import { usePermissions } from "../permissions";
import { useProjectSprints } from "./use-project-sprints";
import { useProjectsListLite } from "./use-projects-list-lite";

/**
 * Whether the active project or sprint is on hold or completed, which makes it read-only for
 * members (admins can still edit). Edit buttons use this; the backend enforces it anyway.
 */
export const useReadOnlyScope = () => {
    const { role } = usePermissions();
    const activeProjectId = useAppSelector((state) => state.project.activeProjectId);
    const activeSprintId = useAppSelector((state) => state.sprint.activeSprintId);
    const { projects } = useProjectsListLite();
    const { sprints } = useProjectSprints(activeProjectId);

    const projectStatus = projects.find((p) => p.id === activeProjectId)?.status;
    const sprintStatus = sprints.find((s) => s.id === activeSprintId)?.status;
    const lockedStatus = [projectStatus, sprintStatus].find((s) => !!s && READ_ONLY_STATUSES.includes(s));

    return { isReadOnly: role !== "admin" && !!lockedStatus, lockedStatus: lockedStatus ?? null };
};
