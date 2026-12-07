import type { ReactNode } from "react";
import type { useAddTaskForm, useAnalysisPage, useChangePasswordForm, useProjectForm, useProjectMembers, useSprintForm, useSprintMembers, useTaskDetail, useTasksPage, useUserForm } from "@/hooks";
import type { AnalysisBySection, AnalysisSection, ProjectInterface, RoleTier, SprintInterface, TaskEventInterface, TaskInterface, TaskStatus, UserInterface, UserLiteInterface, UserSummaryInterface } from "@/interfaces";

/* from components/modules/projects/project-card.tsx */
export interface ProjectCardProps {
    project: ProjectInterface;
    canEdit: boolean;
    canDelete: boolean;
    onEdit: () => void;
    onDelete: () => void;
    onStatusChange: (status: ProjectInterface["status"]) => void;
    onOpenSprints: () => void;
    onOpenMembers: () => void;
    /** Shown in the deleted-projects view: only Restore is offered. */
    isDeleted?: boolean;
    onRestore?: () => void;
}

/* from components/modules/sprints/sprint-card.tsx */
export interface SprintCardProps {
    sprint: SprintInterface;
    canEdit: boolean;
    canActivate: boolean;
    canComplete: boolean;
    canDelete: boolean;
    onEdit: () => void;
    onActivate: () => void;
    onComplete: () => void;
    onDelete: () => void;
    onOpenTasks: () => void;
    onOpenMembers: () => void;
}

/* from components/modules/tasks/task-list.tsx */
export interface TaskBoardProps {
    tasks: TaskInterface[];
    onSelect: (task: TaskInterface) => void;
    /** Asks to move every task in the `from` column to `to`. */
    onMoveAll: (from: TaskStatus, to: TaskStatus) => void;
    isMovingAll: boolean;
}

export interface TaskCardProps {
    task: TaskInterface;
    onSelect: (task: TaskInterface) => void;
}

/* from components/modules/users/user-row.tsx */
export interface UserRowProps {
    user: UserSummaryInterface;
    canEdit: boolean;
    onToggleActive: () => void;
    canDelete: boolean;
    /** Erases the user for good. */
    onDelete: () => void;
    /** Opens the user details window. */
    onOpen: () => void;
}

/* from components/modules/projects/project-form-modal.tsx */
export interface ProjectFormModalProps {
    open: boolean;
    onClose: () => void;
    form: ReturnType<typeof useProjectForm>;
}

/* from components/modules/sprints/sprint-form-modal.tsx */
export interface SprintFormModalProps {
    open: boolean;
    onClose: () => void;
    form: ReturnType<typeof useSprintForm>;
}

/* from components/modules/tasks/add-task-modal.tsx */
export interface AddTaskModalProps {
    open: boolean;
    onClose: () => void;
    members: UserLiteInterface[];
    form: ReturnType<typeof useAddTaskForm>;
}

/* from components/modules/tasks/task-detail-modal.tsx */
export interface TaskDetailModalProps {
    task: TaskInterface | null;
    onClose: () => void;
    detail: ReturnType<typeof useTaskDetail>;
}

/* from components/modules/tasks/task-filters.tsx */
export interface TaskFiltersProps {
    page: ReturnType<typeof useTasksPage>;
}

/* from components/modules/tasks/task-requirements.tsx */
export interface TaskRequirementsProps {
    detail: ReturnType<typeof useTaskDetail>;
}

/* from components/modules/users/user-form-modal.tsx */
export interface UserFormModalProps {
    open: boolean;
    onClose: () => void;
    form: ReturnType<typeof useUserForm>;
    assignableRoles: readonly RoleTier[];
}


/* from components/modules/tasks/task-history.tsx */
export interface TaskHistoryProps {
    events: TaskEventInterface[];
    isLoading: boolean;
}

/* from components/modules/sprints/complete-sprint-modal.tsx */
export interface CompleteSprintModalProps {
    sprint: SprintInterface | null;
    onClose: () => void;
    carryOverTo: string;
    onCarryOverChange: (sprintId: string) => void;
    options: { value: string; label: string }[];
    onConfirm: () => void;
    isLoading: boolean;
}

/* from components/modules/users/user-detail-modal.tsx */
export interface UserDetailModalProps {
    summary: UserSummaryInterface | null;
    user: UserInterface | null;
    /** Loading the details failed. */
    isError: boolean;
    onRetry: () => void;
    onClose: () => void;
    canChangeRole: boolean;
    onChangeRole: (role: RoleTier) => void;
    isChangingRole: boolean;
    canToggleActive: boolean;
    onToggleActive: () => void;
    canDelete: boolean;
    onDelete: () => void;
    isDeleting: boolean;
}

/* from components/modules/analysis */
export interface AnalysisFiltersProps {
    page: ReturnType<typeof useAnalysisPage>;
}

export interface AnalysisSectionProps<S extends AnalysisSection> {
    data: AnalysisBySection[S];
}

export interface AnalysisPanelProps {
    title: string;
    children: ReactNode;
    className?: string;
}

export interface AnalysisSectionViewProps {
    data: AnalysisBySection[AnalysisSection];
}

/* from components/modules/projects/project-members-modal.tsx */
export interface ProjectMembersModalProps {
    project: ProjectInterface | null;
    onClose: () => void;
    members: ReturnType<typeof useProjectMembers>;
}

/* from components/modules/sprints/sprint-members-modal.tsx */
export interface SprintMembersModalProps {
    sprint: SprintInterface | null;
    onClose: () => void;
    members: ReturnType<typeof useSprintMembers>;
}

/* from components/modules/auth/change-password-card.tsx */
export interface ChangePasswordCardProps {
    form: ReturnType<typeof useChangePasswordForm>;
}
