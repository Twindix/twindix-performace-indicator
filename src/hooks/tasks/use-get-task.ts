import { tasksConstants } from "@/constants";
import type { TaskInterface } from "@/interfaces";
import { tasksService } from "@/services";

import { useMutationAction } from "../shared";

export const useGetTask = () => {
    const { mutate, isLoading } = useMutationAction(
        (id: string): Promise<TaskInterface> => tasksService.detailHandler(id),
        {
            errorFallback: tasksConstants.errors.fetchFailed,
            context: "tasks.detail",
        },
    );
    return { getHandler: mutate, isLoading };
};
