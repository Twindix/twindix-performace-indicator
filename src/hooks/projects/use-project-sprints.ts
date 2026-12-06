import { MAX_PER_PAGE, PROJECT_SPRINTS_CACHE } from "@/constants";
import type { SprintInterface } from "@/interfaces";
import { projectsService } from "@/services";

import { invalidateCachedList, seedCachedList, useSessionCachedList } from "../shared";

/**
 * A project's sprints, read through the shared list cache. The topbar and app start-up
 * share one copy; sprint create/update/delete/activate invalidate it. Entries go stale
 * after 60s as a backstop.
 */
const { keyPrefix: KEY_PREFIX, ttlMs: TTL_MS } = PROJECT_SPRINTS_CACHE;

const keyFor = (projectId: string) => `${KEY_PREFIX}${projectId}`;

export const seedProjectSprintsCache = (projectId: string, sprints: SprintInterface[]) =>
    seedCachedList(keyFor(projectId), sprints);

export const invalidateProjectSprintsCache = () => invalidateCachedList(KEY_PREFIX);

export const useProjectSprints = (projectId: string | null | undefined) => {
    const { data, isLoading, refetch } = useSessionCachedList<SprintInterface>(
        keyFor(projectId ?? ""),
        () => projectsService.sprintsHandler(projectId ?? "", { per_page: MAX_PER_PAGE }).then((page) => page.data),
        { enabled: !!projectId, ttlMs: TTL_MS, silent: true, context: "projects.sprints" },
    );
    return { sprints: data, isLoading, refetch };
};
