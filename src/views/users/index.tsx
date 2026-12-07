import { Plus, UserCog } from "lucide-react";

import { Button } from "@/atoms";
import { EmptyState, Pagination, QueryBoundary } from "@/components";
import { PageHeader } from "@/layouts";
import { UserDetailModal, UserFormModal, UserRow } from "@/components/modules/users";
import { UsersSkeleton } from "@/components/skeletons";
import { t, useUserForm, useUsersPage } from "@/hooks";

export const UsersView = () => {
    const page = useUsersPage();
    const form = useUserForm({ isOpen: page.isAddOpen, onCreated: page.onCreated });

    return (
        <div className="flex-1 flex flex-col">
            <PageHeader title={t("User Management")} description={t("Manage team members")} />

            {page.canCreate && (
                <div className="flex justify-end mb-6">
                    <Button onClick={page.openAdd} className="gap-2" icon={Plus}>{t("Add User")}</Button>
                </div>
            )}

            <QueryBoundary
                isLoading={page.isLoading && page.users.length === 0}
                skeleton={<UsersSkeleton />}
                isError={page.isError}
                onRetry={page.refetch}
                empty={page.users.length === 0}
                emptyState={<EmptyState icon={UserCog} title={t("No Users")} description={t("Add team members to get started")} />}
            >
                <div className="flex flex-col gap-3">
                    {page.users.map((user) => (
                        <UserRow key={user.id} user={user} canEdit={page.canManageUser(user)} onToggleActive={() => page.toggleActive(user)} canDelete={page.canDeleteUser(user)} onDelete={() => page.deleteUser(user)} onOpen={() => page.openUser(user)} />
                    ))}
                </div>

                <Pagination meta={page.meta} onPageChange={page.setPage} onPerPageChange={page.setPerPage} isLoading={page.isLoading} />
            </QueryBoundary>

            <UserDetailModal
                summary={page.openedUser}
                user={page.detail.user}
                isError={page.detail.isError}
                onRetry={page.detail.refetch}
                onClose={page.closeUser}
                canChangeRole={page.canChangeRole}
                onChangeRole={page.changeRole}
                isChangingRole={page.isChangingRole}
                canToggleActive={page.canToggleOpenedUser}
                onToggleActive={() => { if (page.openedUser) page.toggleActive(page.openedUser); }}
                canDelete={page.canDeleteOpenedUser}
                onDelete={() => { if (page.openedUser) page.deleteUser(page.openedUser); }}
                isDeleting={page.isDeleting}
            />

            <UserFormModal open={page.isAddOpen} onClose={page.closeAdd} form={form} assignableRoles={page.assignableRoles} />
        </div>
    );
};
