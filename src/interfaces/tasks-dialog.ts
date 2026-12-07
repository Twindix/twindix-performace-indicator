import type { TaskPriority } from "@/enums";

export interface RequirementDraftInterface {
    id: string;
    label: string;
}

export interface AddTaskFormState {
    title: string;
    description: string;
    assigneeIds: string[];
    priority: TaskPriority;
    estimatedHours: number;
    requirements: RequirementDraftInterface[];
    /** Local date-time from the picker; sent as ISO with timezone. */
    startTime: string;
    deadline: string;
}
