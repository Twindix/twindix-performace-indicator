import { apisData } from "@/constants";
import type { CreateUserPayloadInterface, DeactivateUserResultInterface, PermanentDeleteUserResultInterface, RoleTier, UpdateUserPayloadInterface, UserInterface, UserListParamsInterface, UserLiteInterface, UserSummaryInterface } from "@/interfaces";
import { api } from "@/lib/api";

export const usersService = {
    listHandler: (params?: UserListParamsInterface) => api.list<UserSummaryInterface>(apisData.users.list, params),
    listLiteHandler: (params?: { search?: string; per_page?: number }) => api.list<UserLiteInterface>(apisData.users.listLite, params),
    detailHandler: (id: string) => api.get<UserInterface>(apisData.users.detail(id)),
    createHandler: (payload: CreateUserPayloadInterface) => api.post<UserInterface>(apisData.users.create, payload),
    updateHandler: (id: string, payload: UpdateUserPayloadInterface) => api.put<UserInterface>(apisData.users.update(id), payload),
    changeRoleHandler: (id: string, role_tier: RoleTier) => api.patch<UserInterface>(apisData.users.role(id), { role_tier }),
    activateHandler: (id: string) => api.patch<UserInterface>(apisData.users.activate(id)),
    /** Deactivates the user; the backend may ask for confirmation first. */
    deactivateHandler: (id: string) => api.delete<DeactivateUserResultInterface>(apisData.users.deactivate(id)),
    /** Erases the user for good; the backend always asks for confirmation first. */
    permanentDeleteHandler: (id: string) => api.delete<PermanentDeleteUserResultInterface>(apisData.users.permanentDelete(id)),
};
