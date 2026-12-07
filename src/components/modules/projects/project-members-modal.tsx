import { Plus, Trash2, Users } from "lucide-react";

import { Button, Skeleton } from "@/atoms";
import { Combobox, EmptyState, Modal, ModalContent, ModalDescription, ModalHeader, ModalTitle, QueryBoundary, UserAvatar } from "@/components";
import { t } from "@/hooks";
import type { ProjectMembersModalProps } from "@/interfaces";

/** A project's members; admins add active users and remove members here. */
export const ProjectMembersModal = ({ project, onClose, members }: ProjectMembersModalProps) => (
    <Modal open={!!project} onOpenChange={(open) => { if (!open) onClose(); }}>
        <ModalContent className="max-w-md max-h-[85vh] overflow-y-auto">
            <ModalHeader>
                <ModalTitle>{t("Members")}</ModalTitle>
                <ModalDescription>{project?.name}</ModalDescription>
            </ModalHeader>

            {members.canManage && (
                <div className="flex items-center gap-2 mt-2">
                    <Combobox
                        value={members.pickedUserId}
                        onValueChange={members.setPickedUserId}
                        options={members.addOptions}
                        placeholder={t("Add a member")}
                        searchPlaceholder={t("Search users...")}
                        emptyLabel={t("No matches")}
                        className="flex-1"
                        triggerClassName="w-full"
                    />
                    <Button size="sm" icon={Plus} onClick={members.addMember} disabled={!members.pickedUserId || members.isAdding}>{t("Add")}</Button>
                </div>
            )}

            <div className="mt-4">
                <QueryBoundary
                    isLoading={members.isLoading && members.members.length === 0}
                    skeleton={<div className="space-y-3">{[...Array(4)].map((_, i) => <Skeleton key={i} className="h-7 w-2/3" />)}</div>}
                    isError={members.isError}
                    onRetry={members.refetch}
                    empty={members.members.length === 0}
                    emptyState={<EmptyState icon={Users} title={t("No members yet")} description={t("Add people so they can see and work in this project.")} />}
                >
                    <ul className="divide-y divide-border">
                        {members.members.map((member) => (
                            <li key={member.id} className="flex items-center justify-between gap-3 py-2">
                                <UserAvatar initials={member.user.avatar_initials} name={member.user.full_name} nameClassName="text-sm text-text-dark" />
                                {members.canManage && (
                                    <Button variant="ghost-destructive" size="icon-sm" icon={Trash2} onClick={() => members.removeMember(member)} aria-label={t("Remove")} title={t("Remove")} />
                                )}
                            </li>
                        ))}
                    </ul>
                </QueryBoundary>
            </div>
        </ModalContent>
    </Modal>
);
