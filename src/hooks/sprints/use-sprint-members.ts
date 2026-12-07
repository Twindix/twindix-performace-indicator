import { sprintsConstants } from "@/constants";
import type { SprintMemberInterface } from "@/interfaces";
import { sprintsService } from "@/services";

import { useQueryAction } from "../shared";

/** The people working in a sprint (anyone with a task there) and their task counts in it. */
export const useSprintMembers = (sprintId: string | undefined) => {
    const { data, isLoading, isError, refetch } = useQueryAction<SprintMemberInterface[]>(
        () => sprintsService.membersHandler(sprintId!),
        [sprintId],
        { enabled: !!sprintId, initialData: [], errorFallback: sprintsConstants.errors.membersFetchFailed, context: "sprints.members" },
    );
    return { members: data ?? [], isLoading, isError, refetch };
};
