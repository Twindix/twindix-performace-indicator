import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { READ_ONLY_STATUSES, routesData } from "@/constants";
import type { SprintInterface } from "@/interfaces";
import { setActiveSprint, useAppDispatch, useAppSelector } from "@/store";

import { usePermissions } from "../permissions";
import { useCrudModals, useTarget } from "../shared";
import { useActivateSprint } from "./use-activate-sprint";
import { useCompleteSprint } from "./use-complete-sprint";
import { useDeleteSprint } from "./use-delete-sprint";
import { useSprintsList } from "./use-sprints-list";

/**
 * Everything the Sprints page does: the list, create/edit/delete, activating, completing with
 * carry-over, and opening a sprint's tasks. Deleting may first show the backend's warning.
 */
export const useSprintsPage = () => {
    const p = usePermissions();
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const activeProjectId = useAppSelector((state) => state.project.activeProjectId);
    const list = useSprintsList();
    const modals = useCrudModals<SprintInterface>();
    const { deleteHandler } = useDeleteSprint();
    const { activateHandler } = useActivateSprint();
    const { completeHandler, isLoading: isCompleting } = useCompleteSprint();
    const completing = useTarget<SprintInterface>();
    const membersOf = useTarget<SprintInterface>();
    const [carryOverTo, setCarryOverTo] = useState("");

    const onSaved = (sprint: SprintInterface) => {
        list.patchSprintLocal(sprint);
        modals.closeForm();
    };

    const remove = async (sprint: SprintInterface) => {
        if (await deleteHandler(sprint.id)) list.removeSprintLocal(sprint.id);
    };

    const activate = async (sprint: SprintInterface) => {
        const updated = await activateHandler(sprint.id);
        if (updated) list.refetch(); // the previously active sprint went back to planned
    };

    const openComplete = (sprint: SprintInterface) => { setCarryOverTo(""); completing.open(sprint); };

    const confirmComplete = async () => {
        if (!completing.target) return;
        const result = await completeHandler(completing.target.id, carryOverTo || undefined);
        if (result) {
            list.patchSprintLocal(result.sprint);
            completing.close();
        }
    };

    /** Open sprints of this project that unfinished tasks can be carried over to. */
    const carryOverOptions = list.sprints
        .filter((s) => s.id !== completing.target?.id && !READ_ONLY_STATUSES.includes(s.status) && s.status !== "archived")
        .map((s) => ({ value: s.id, label: s.name }));

    const openTasks = (sprint: SprintInterface) => {
        dispatch(setActiveSprint(sprint.id));
        navigate(routesData.tasks);
    };

    return {
        ...list,
        ...modals,
        hasProject: !!activeProjectId,
        onSaved,
        remove,
        activate,
        completingSprint: completing.target,
        openComplete,
        closeComplete: completing.close,
        carryOverTo,
        setCarryOverTo,
        carryOverOptions,
        confirmComplete,
        isCompleting,
        openTasks,
        membersSprint: membersOf.target,
        openMembers: membersOf.open,
        closeMembers: membersOf.close,
        canCreate: p.sprints.create(),
        canEdit: p.sprints.edit(),
        canActivate: p.sprints.activate(),
        canComplete: p.sprints.complete(),
        canDelete: p.sprints.delete(),
    };
};
