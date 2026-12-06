import { projectsConstants } from "@/constants";
import type { ProjectInterface } from "@/interfaces";
import { projectsService } from "@/services";

import { useMutationAction } from "../shared";

/** 🔒 `PATCH /projects/{id}/restore`: bring back a deleted project with everything in it. */
export const useRestoreProject = () => {
    const { mutate, isLoading } = useMutationAction(
        (id: string): Promise<ProjectInterface> => projectsService.restoreHandler(id),
        { successMessage: projectsConstants.messages.restoreSuccess, errorFallback: projectsConstants.errors.restoreFailed, context: "projects.restore" },
    );
    return { restoreHandler: mutate, isLoading };
};
