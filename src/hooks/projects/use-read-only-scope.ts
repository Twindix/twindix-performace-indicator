import { READ_ONLY_STATUSES } from "@/constants";
import { useAppSelector } from "@/store";

import { usePermissions } from "../permissions";
import { useProjectSprints } from "./use-project-sprints";
import { useProjectsListLite } from "./use-projects-list-lite";

/**
 * Whether the active project or sprint is on hold or completed, which makes it read-only for
 * members (admins can still edit), and whether both are active, which work needs: tasks can't be made
 * ready or started outside an active project and sprint. Buttons use this; the backend enforces it.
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

    const isWorkActive = projectStatus === "active" && sprintStatus === "active";

    return { isReadOnly: role !== "admin" && !!lockedStatus, lockedStatus: lockedStatus ?? null, isWorkActive };
};
