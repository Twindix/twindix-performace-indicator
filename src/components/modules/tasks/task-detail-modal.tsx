import { Activity, ArrowLeft, ArrowRight, CalendarClock, Circle, ClipboardList, History, Trash2, User } from "lucide-react";

import { Badge, Button, InfoItem } from "@/atoms";
import { Alert, ConfirmModal, Modal, ModalContent, ModalDescription, ModalHeader, ModalTitle, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, UserAvatar } from "@/components";
import { buttonsConstants, TASK_PRIORITY_VARIANT } from "@/constants";
import { t } from "@/hooks";
import { capitalize, cn, formatDate, formatDateTime } from "@/utils";

import { TaskHistory } from "./task-history";
import { TaskRequirements } from "./task-requirements";
import type { TaskDetailModalProps } from "@/interfaces";

const valueClass = "text-sm font-medium text-text-dark";

export const TaskDetailModal = ({ task, onClose, detail }: TaskDetailModalProps) => {
    if (!task) return null;
    const { status } = detail;

    return (
        <Modal open onOpenChange={(open) => { if (!open) onClose(); }}>
            <ModalContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
                <ModalHeader>
                    <div className="flex items-center gap-2 mb-1">
                        <Badge variant={TASK_PRIORITY_VARIANT[task.priority] ?? "default"}>{t(capitalize(task.priority))}</Badge>
                        {detail.canDelete && (
                            <Button variant="ghost-destructive" size="sm" onClick={detail.askDelete} className="ms-auto gap-1.5 h-7 px-2 me-8" icon={Trash2} iconClassName="h-3.5 w-3.5">
                                {t(buttonsConstants.delete)}
                            </Button>
                        )}
                    </div>
                    <ModalTitle className="text-xl">{task.title}</ModalTitle>
                    <ModalDescription>{task.description}</ModalDescription>
                </ModalHeader>

                {detail.isReadOnly && <Alert className="mt-3">{t("This project or sprint is on hold or completed, so the task is read-only.")}</Alert>}

                {/* Status and the moves this user may make */}
                <div className="flex items-center justify-between gap-3 mt-3 p-3 rounded-xl bg-muted">
                    <div className="flex items-center gap-2">
                        <div className={cn("h-2.5 w-2.5 rounded-full", status.color)} />
                        <span className="text-sm font-semibold text-text-dark">{t(status.label)}</span>
                    </div>
                    <div className="flex flex-wrap items-center justify-end gap-2">
                        {detail.statusMoves.map((move) => (
                            <Button
                                key={move.status}
                                size="sm"
                                variant={move.direction === "forward" ? "default" : "outline"}
                                onClick={() => detail.moveTo(move.status)}
                                disabled={!!move.blockedReason}
                                title={move.blockedReason ? t(move.blockedReason) : undefined}
                                className="gap-1.5"
                            >
                                {move.direction === "back" && <ArrowLeft className="h-3.5 w-3.5" />}
                                {t(move.label)}
                                {move.direction === "forward" && <ArrowRight className="h-3.5 w-3.5" />}
                            </Button>
                        ))}
                    </div>
                </div>
                {detail.blockedMessage && <p className="mt-1.5 text-xs text-text-muted">{t(detail.blockedMessage)}</p>}
                {detail.statusMoves.filter((move) => move.blockedReason).map((move) => (
                    <p key={move.status} className="mt-1.5 text-xs text-text-muted">{t(move.blockedReason!)}</p>
                ))}

                {/* Details */}
                <div className="grid grid-cols-2 gap-4 mt-4 pb-4 border-b border-border">
                    <InfoItem icon={User} label={t("Assignees")}>
                        {task.assignees.length > 0 ? (
                            <span className="flex flex-col gap-1 mt-0.5">
                                {task.assignees.map((a) => (
                                    <UserAvatar key={a.id} initials={a.avatar_initials} name={a.full_name} className="h-5 w-5" fallbackClassName="text-[8px]" />
                                ))}
                            </span>
                        ) : (
                            <span className="text-sm font-medium text-text-muted">{t("Unassigned")}</span>
                        )}
                    </InfoItem>
                    <InfoItem icon={ClipboardList} label={t("Task Number")}><p className={valueClass}>{task.task_number ?? task.id}</p></InfoItem>
                    <InfoItem icon={Circle} label={t("Created")}><p className={valueClass}>{task.created_at ? formatDate(task.created_at) : "—"}</p></InfoItem>
                    <InfoItem icon={Activity} label={t("Status")}>
                        <span className={cn("text-sm font-semibold", status.color.replace("bg-", "text-"))}>{t(status.label)}</span>
                    </InfoItem>
                    {task.estimated_hours ? (
                        <InfoItem icon={Circle} label={t("Estimated Hours")}><p className={valueClass}>{task.estimated_hours}h</p></InfoItem>
                    ) : null}
                    {task.start_time && <InfoItem icon={CalendarClock} label={t("Start Time")}><p className={valueClass}>{formatDateTime(task.start_time)}</p></InfoItem>}
                    {task.dead_time && <InfoItem icon={CalendarClock} label={t("Dead Time")}><p className={valueClass}>{formatDateTime(task.dead_time)}</p></InfoItem>}
                </div>

                <TaskRequirements detail={detail} />

                {detail.canMoveToSprint && (
                    <div className="mt-4 pb-4 border-b border-border flex items-center justify-between gap-3">
                        <p className="text-xs font-semibold text-text-secondary uppercase tracking-wide">{t("Move to sprint")}</p>
                        <Select value="" onValueChange={detail.moveToSprint} disabled={detail.isMovingSprint}>
                            <SelectTrigger className="w-[200px] h-8 text-xs"><SelectValue placeholder={t("Choose a sprint")} /></SelectTrigger>
                            <SelectContent>
                                {detail.sprintOptions.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                )}

                <div className="mt-4">
                    <Button variant="link" size="sm" className="h-auto px-0 text-xs gap-1 hover:no-underline" icon={History} iconClassName="h-3.5 w-3.5" onClick={detail.toggleHistory}>
                        {detail.showHistory ? t("Hide history") : t("Show history")}
                    </Button>
                    {detail.showHistory && <div className="mt-2"><TaskHistory events={detail.history.events} isLoading={detail.history.isLoading} /></div>}
                </div>

                <ConfirmModal
                    open={detail.isConfirmingDelete}
                    onOpenChange={(open) => { if (!open) detail.cancelDelete(); }}
                    title={t("Delete Task")}
                    onConfirm={detail.deleteTask}
                    isLoading={detail.isDeletingTask}
                >
                    {t("Are you sure you want to delete")} <strong className="text-text-dark">{task.title}</strong>? {t("This action cannot be undone.")}
                </ConfirmModal>
            </ModalContent>
        </Modal>
    );
};
