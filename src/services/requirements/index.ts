import { apisData } from "@/constants";
import type { CreateRequirementPayloadInterface, ListParams, RequirementInterface, UpdateRequirementPayloadInterface } from "@/interfaces";
import { api } from "@/lib/api";

export const requirementsService = {
    listHandler: (taskId: string, params?: ListParams) => api.list<RequirementInterface>(apisData.requirements.list(taskId), params),
    createHandler: (taskId: string, payload: CreateRequirementPayloadInterface) => api.post<RequirementInterface>(apisData.requirements.create(taskId), payload),
    updateHandler: (id: string, payload: UpdateRequirementPayloadInterface) => api.put<RequirementInterface>(apisData.requirements.update(id), payload),
    /** Sets `is_done` (safe on double-click) when given, otherwise flips it. */
    toggleHandler: (id: string, isDone?: boolean) => api.patch<RequirementInterface>(apisData.requirements.toggle(id), isDone === undefined ? {} : { is_done: isDone }),
    deleteHandler: (id: string) => api.delete<null>(apisData.requirements.delete(id)),
};
