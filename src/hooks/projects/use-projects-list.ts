
import { projectsConstants } from "@/constants";
import type { ProjectInterface, UseProjectsListOptions } from "@/interfaces";
import { projectsService } from "@/services";

import { usePaginatedQuery } from "../shared";

export const useProjectsList = ({ status, deleted, initialPerPage }: UseProjectsListOptions = {}) => {
    const { items, meta, page, perPage, isLoading, isError, setPage, setPerPage, refetch, patchItem, removeItem, prependItem } = usePaginatedQuery<ProjectInterface>(
        ({ page, per_page }) => projectsService.listHandler({ page, per_page, status, deleted: deleted ? 1 : undefined }),
        [status, deleted],
        {
            errorFallback: projectsConstants.errors.fetchFailed,
            context: "projects.list",
            initialPerPage,
        },
    );

    return { projects: items, meta, page, perPage, isLoading, isError, setPage, setPerPage, refetch, patchProjectLocal: patchItem, removeProjectLocal: removeItem, prependProjectLocal: prependItem };
};
