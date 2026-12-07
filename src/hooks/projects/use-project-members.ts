import { useState } from "react";

import { MAX_PER_PAGE, projectsConstants } from "@/constants";
import type { ProjectMemberInterface } from "@/interfaces";
import { projectsService } from "@/services";

import { usePermissions } from "../permissions";
import { useMutationAction, useQueryAction } from "../shared";
import { useUsersListLite } from "../users";

/**
 * A project's members (`GET /projects/{id}/members`); admins can add active users and remove
 * members (the backend asks first when they have open tasks there). `onCountChange` gets the new total.
 */
export const useProjectMembers = (projectId: string | undefined, onCountChange?: (count: number) => void) => {
    const canManage = usePermissions().projects.manageMembers();
    const { users } = useUsersListLite();
    const [pickedUserId, setPickedUserId] = useState("");

    const { data, isLoading, isError, refetch, setData } = useQueryAction<ProjectMemberInterface[]>(
        async () => (await projectsService.membersHandler(projectId!, { per_page: MAX_PER_PAGE })).data,
        [projectId],
        { enabled: !!projectId, initialData: [], errorFallback: projectsConstants.errors.membersFetchFailed, context: "projects.members" },
    );
    const members = data ?? [];

    const setMembers = (next: ProjectMemberInterface[]) => {
        setData(next);
        onCountChange?.(next.length);
    };

    const add = useMutationAction(
        (userId: string) => projectsService.addMemberHandler(projectId!, userId),
        { successMessage: projectsConstants.messages.addMemberSuccess, errorFallback: projectsConstants.errors.addMemberFailed, context: "projects.addMember" },
    );
    const remove = useMutationAction(
        (userId: string) => projectsService.removeMemberHandler(projectId!, userId),
        { successMessage: projectsConstants.messages.removeMemberSuccess, errorFallback: projectsConstants.errors.removeMemberFailed, context: "projects.removeMember" },
    );

    const addMember = async () => {
        if (!pickedUserId) return;
        const created = await add.mutate(pickedUserId);
        if (created) {
            setMembers([...members, created]);
            setPickedUserId("");
        }
    };

    const removeMember = async (member: ProjectMemberInterface) => {
        if (await remove.mutate(member.user.id)) setMembers(members.filter((m) => m.id !== member.id));
    };

    /** Active users who aren't members yet. */
    const memberIds = new Set(members.map((m) => m.user.id));
    const addOptions = users.filter((u) => !memberIds.has(u.id)).map((u) => ({ value: u.id, label: u.full_name }));

    return {
        members,
        isLoading,
        isError,
        refetch,
        canManage,
        addOptions,
        pickedUserId,
        setPickedUserId,
        addMember,
        isAdding: add.isLoading,
        removeMember,
    };
};
