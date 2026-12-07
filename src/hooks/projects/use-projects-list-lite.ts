import { LOOKUP_CACHE_KEYS, MAX_PER_PAGE, projectsConstants } from "@/constants";
import type { ProjectLiteInterface } from "@/interfaces";
import { projectsService } from "@/services";

import { useSessionCachedList } from "../shared";

export const useProjectsListLite = () => {
    const { data, isLoading, refetch } = useSessionCachedList<ProjectLiteInterface>(
        LOOKUP_CACHE_KEYS.projectsLite,
        () => projectsService.listLiteHandler({ per_page: MAX_PER_PAGE }).then((page) => page.data),
        { errorFallback: projectsConstants.errors.fetchFailed, context: "projects.listLite" },
    );
    return { projects: data, isLoading, refetch };
};
