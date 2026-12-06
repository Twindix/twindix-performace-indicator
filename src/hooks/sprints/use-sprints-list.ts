
import { sprintsConstants } from "@/constants";
import type { SprintInterface, UseSprintsListOptions } from "@/interfaces";
import { projectsService } from "@/services";
import { useAppSelector } from "@/store";

import { usePaginatedQuery } from "../shared";

export const useSprintsList = ({ initialPerPage }: UseSprintsListOptions = {}) => {
    const activeProjectId = useAppSelector((state) => state.project.activeProjectId);

    const { items, meta, page, perPage, isLoading, isError, setPage, setPerPage, refetch, upsertItem, removeItem } = usePaginatedQuery<SprintInterface>(
        ({ page, per_page }) => projectsService.sprintsHandler(activeProjectId, { page, per_page }),
        [activeProjectId],
        {
            enabled: !!activeProjectId,
            errorFallback: sprintsConstants.errors.fetchFailed,
            context: "sprints.list",
            initialPerPage,
        },
    );

    return { sprints: items, meta, page, perPage, isLoading, isError, setPage, setPerPage, refetch, patchSprintLocal: upsertItem, removeSprintLocal: removeItem };
};
