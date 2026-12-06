import type { useAddTaskForm, useProjectForm, useSprintForm, useTaskDetail, useTasksPage, useUserForm } from "@/hooks";
import type { ProjectInterface, RoleTier, SprintInterface, SprintProgressInterface, TaskEventInterface, TaskInterface, UserLiteInterface, UserSummaryInterface } from "@/interfaces";

/* from components/modules/dashboard/metric-box.tsx */
export interface MetricBoxProps {
    label: string;
    value: number | null;
    suffix?: string;
}

/* from components/modules/projects/project-card.tsx */
export interface ProjectCardProps {
    project: ProjectInterface;
    canEdit: boolean;
    canDelete: boolean;
    onEdit: () => void;
    onDelete: () => void;
    onStatusChange: (status: ProjectInterface["status"]) => void;
    onOpenSprints: () => void;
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
}

/* from components/modules/tasks/task-list.tsx */
export interface TaskListProps {
    tasks: TaskInterface[];
    onSelect: (task: TaskInterface) => void;
}

/* from components/modules/users/user-row.tsx */
export interface UserRowProps {
    user: UserSummaryInterface;
    canEdit: boolean;
    onToggleActive: () => void;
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

/* from components/modules/dashboard/sprint-progress-card.tsx */
export interface SprintProgressCardProps {
    progress: SprintProgressInterface;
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
