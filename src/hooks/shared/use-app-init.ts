import { useCallback, useEffect, useState } from "react";

import { MAX_PER_PAGE } from "@/constants";
import type { ProjectInterface, SprintInterface } from "@/interfaces";
import { projectsService } from "@/services";
import { setActiveProject, setActiveSprint, useAppDispatch, useAppSelector } from "@/store";

import { pickSprintId } from "@/lib/sprints";

import { seedProjectSprintsCache } from "../projects/use-project-sprints";

/**
 * Resolves the initial active project + sprint on app load.
 *
 *   • Prefers a persisted selection from localStorage (when still valid).
 *   • Otherwise iterates active projects in order and picks the first one
 *     that has at least one sprint. Falls back to the first active project
 *     when none of them have sprints.
 *   • Within the chosen project, picks the first active sprint.
 *
 * Returns { isReady } — `false` until the resolver finishes (use it to gate
 * the dashboard with a loader).
 */
/** All of a project's sprints (one page of the maximum size); none if the request fails. */
const loadAllSprints = (projectId: string): Promise<SprintInterface[]> =>
    projectsService.sprintsHandler(projectId, { per_page: MAX_PER_PAGE }).then((page) => page.data).catch(() => []);

export const useAppInit = () => {
    const [isReady, setIsReady] = useState(false);

    const dispatch = useAppDispatch();
    const activeProjectId = useAppSelector((state) => state.project.activeProjectId);
    const onSetActiveProject = useCallback((id: string) => dispatch(setActiveProject(id)), [dispatch]);
    const activeSprintId = useAppSelector((state) => state.sprint.activeSprintId);
    const onSetActiveSprint = useCallback((id: string) => dispatch(setActiveSprint(id)), [dispatch]);

    useEffect(() => {
        // Fast path: localStorage already has both — trust it and skip the resolver entirely.
        if (activeProjectId && activeSprintId) {
            setIsReady(true);
            return;
        }

        let cancelled = false;

        const resolve = async () => {
            try {
                // 1. Fetch active projects to scan.
                const res = await projectsService.listHandler({ status: "active", per_page: MAX_PER_PAGE });
                if (cancelled) return;
                const activeProjects: ProjectInterface[] = res.data;

                // 2. Pick a project: keep persisted (if still active), else first active with active sprints.
                let chosen: ProjectInterface | undefined;
                let sprintsForChosen: SprintInterface[] | undefined;

                if (activeProjectId) {
                    chosen = activeProjects.find((p) => p.id === activeProjectId);
                }

                if (!chosen && activeProjects.length > 0) {
                    const sprintsByProject = await Promise.all(
                        activeProjects.map((p) => loadAllSprints(p.id)),
                    );
                    if (cancelled) return;
                    // "Has sprints" means has at least one ACTIVE sprint — a project full of
                    // planned/completed sprints isn't a useful default.
                    const withActiveSprintsIdx = sprintsByProject.findIndex((arr) => arr.some((s) => s.status === "active"));
                    const idx = withActiveSprintsIdx >= 0 ? withActiveSprintsIdx : 0;
                    chosen = activeProjects[idx];
                    // Reuse the already-fetched sprints — saves one round-trip below.
                    sprintsForChosen = sprintsByProject[idx];
                }

                // 3. Apply chosen project + first active sprint inside it.
                if (chosen) {
                    if (chosen.id !== activeProjectId) onSetActiveProject(chosen.id);

                    // Only fetch sprints if we don't already have them from step 2.
                    const sprints = sprintsForChosen ?? (await loadAllSprints(chosen.id));
                    if (cancelled) return;

                    // Seed the topbar's sprints cache so it doesn't fetch the same list again.
                    seedProjectSprintsCache(chosen.id, sprints);

                    const activeSprints = sprints.filter((s) => s.status === "active");

                    const nextSprintId = pickSprintId(activeSprints, activeSprintId);
                    if (nextSprintId !== activeSprintId) onSetActiveSprint(nextSprintId);
                } else {
                    if (activeProjectId) onSetActiveProject("");
                    if (activeSprintId) onSetActiveSprint("");
                }
            } finally {
                if (!cancelled) setIsReady(true);
            }
        };

        resolve();
        return () => {
            cancelled = true;
        };
        // Run once on mount; subsequent project/sprint changes are handled by topbar effects.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return { isReady };
};
