import { AlertCircle, CalendarClock, Clock, FileText, ListChecks, Plus, User, X } from "lucide-react";

import { Button, DateTimePicker, Input, Textarea } from "@/atoms";
import { FormField, Modal, ModalActions, ModalContent, ModalDescription, ModalHeader, ModalTitle, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components";
import { buttonsConstants, TASK_PRIORITY_OPTIONS } from "@/constants";
import type { AddTaskModalProps } from "@/interfaces";
import type { TaskPriority } from "@/enums";
import { t } from "@/hooks";

export const AddTaskModal = ({ open, onClose, members, form }: AddTaskModalProps) => {
    const { values, setValue, getError, submit, isSubmitting, requirementDraft } = form;

    return (
        <Modal open={open} onOpenChange={(o) => { if (!o) onClose(); }}>
            <ModalContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <ModalHeader>
                    <div className="flex items-center gap-2 mb-1">
                        <Plus className="h-5 w-5 text-primary" />
                        <ModalTitle>{t("Add New Task")}</ModalTitle>
                    </div>
                    <ModalDescription>{t("Create a new task and assign it to a team member")}</ModalDescription>
                </ModalHeader>

                <form onSubmit={submit} className="space-y-5 mt-4">
                    <FormField label={t("Title")} htmlFor="title" icon={FileText} required error={getError("title")}>
                        <Input id="title" placeholder={t("Enter task title")} value={values.title} onChange={(e) => setValue("title", e.target.value)} />
                    </FormField>

                    <FormField label={t("Description")} htmlFor="description" icon={FileText} error={getError("description")}>
                        <Textarea id="description" placeholder={t("Enter task description...")} value={values.description} onChange={(e) => setValue("description", e.target.value)} rows={3} />
                    </FormField>

                    <FormField label={t("Requirements")} icon={ListChecks}>
                        <div className="flex gap-2">
                            <Input
                                placeholder={t("Add a requirement...")}
                                value={requirementDraft.value}
                                onChange={(e) => requirementDraft.setValue(e.target.value)}
                                onKeyDown={requirementDraft.onKeyDown}
                                className="flex-1"
                            />
                            <Button type="button" variant="outline" onClick={requirementDraft.save} className="gap-1.5 shrink-0" icon={Plus}>
                                {t(buttonsConstants.add)}
                            </Button>
                        </div>
                        {values.requirements.length > 0 && (
                            <div className="space-y-2 mt-2">
                                {values.requirements.map((req) => (
                                    <div key={req.id} className="flex items-center gap-3 rounded-lg border border-border bg-muted px-3 py-2">
                                        <span className="flex-1 text-sm text-text-dark">{req.label}</span>
                                        <Button type="button" variant="subtle" size="icon-xs" className="rounded-full hover:text-error hover:bg-surface" onClick={() => form.removeRequirement(req.id)} aria-label={t(buttonsConstants.delete)}>
                                            <X className="h-4 w-4" />
                                        </Button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </FormField>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <FormField label={t("Assigned To")} htmlFor="assignee" icon={User} required error={getError("assigned_to")}>
                            <Select value={values.assigned_to} onValueChange={(v) => setValue("assigned_to", v)}>
                                <SelectTrigger id="assignee" className="w-full"><SelectValue placeholder={t("Select assignee")} /></SelectTrigger>
                                <SelectContent>
                                    {members.map((member) => (
                                        <SelectItem key={member.id} value={member.id}>
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs font-medium bg-muted rounded-full h-5 w-5 flex items-center justify-center">{member.avatar_initials}</span>
                                                <span>{member.full_name}</span>
                                            </div>
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </FormField>

                        <FormField label={t("Priority")} htmlFor="priority" icon={AlertCircle} error={getError("priority")}>
                            <Select value={values.priority} onValueChange={(v) => setValue("priority", v as TaskPriority)}>
                                <SelectTrigger id="priority" className="w-full"><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    {TASK_PRIORITY_OPTIONS.map((o) => (
                                        <SelectItem key={o.value} value={o.value}><span className={o.color}>{t(o.label)}</span></SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </FormField>

                        <FormField label={t("Estimated Hours")} htmlFor="estimatedHours" icon={Clock} required error={getError("estimated_hours")}>
                            <Input
                                id="estimatedHours"
                                type="number"
                                min={0.5}
                                step={0.5}
                                placeholder={t("Hours")}
                                value={values.estimatedHours || ""}
                                onChange={(e) => setValue("estimatedHours", parseFloat(e.target.value) || 0)}
                            />
                        </FormField>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FormField label={t("Start Time")} htmlFor="startTime" icon={CalendarClock} error={getError("start_time")}>
                            <DateTimePicker id="startTime" value={values.startTime} onChange={(v) => setValue("startTime", v)} />
                        </FormField>

                        <FormField label={t("Dead Time")} htmlFor="deadline" icon={CalendarClock} error={getError("dead_time")}>
                            <DateTimePicker id="deadline" min={values.startTime} value={values.deadline} onChange={(v) => setValue("deadline", v)} />
                        </FormField>
                    </div>

                    <ModalActions onCancel={onClose} submitLabel="Create Task" submitIcon={Plus} isSubmitting={isSubmitting} className="gap-3 pt-4 border-t border-border mt-0" />
                </form>
            </ModalContent>
        </Modal>
    );
};
