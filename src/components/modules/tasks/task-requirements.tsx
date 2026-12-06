import { AlertCircle, CheckCircle2, ListChecks, Pencil, Plus, X } from "lucide-react";

import { Button, Skeleton } from "@/atoms";
import { Checkbox, InlineInput } from "@/components";
import { buttonsConstants } from "@/constants";
import { t } from "@/hooks";
import { cn } from "@/utils";
import type { TaskRequirementsProps } from "@/interfaces";

/** The requirements checklist inside the task modal. */
export const TaskRequirements = ({ detail }: TaskRequirementsProps) => {
    const { requirements, isFetchingReqs, canToggleRequirements: canToggle, canManageRequirements: canManage, addRequirement } = detail;

    return (
        <div className="mt-4 pb-4 border-b border-border">
            <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-semibold text-text-secondary uppercase tracking-wide flex items-center gap-1.5">
                    <ListChecks className="h-3.5 w-3.5" />
                    {t("Requirements")}
                    {requirements.length > 0 && <span className="bg-muted rounded-full px-1.5 py-0.5 text-[10px] font-bold">{requirements.length}</span>}
                </p>
                {!addRequirement.isEditing && canManage && (
                    <Button variant="link" size="sm" className="h-auto px-0 text-xs gap-1 hover:no-underline hover:text-primary-dark" icon={Plus} iconClassName="h-3 w-3" onClick={() => addRequirement.start()}>
                        {t(buttonsConstants.add)}
                    </Button>
                )}
            </div>

            <div className="space-y-2">
                {isFetchingReqs && requirements.length === 0 && [...Array(2)].map((_, i) => (
                    <div key={i} className="flex items-center gap-3 rounded-lg px-3 py-2 bg-muted">
                        <Skeleton className="h-4 w-4 rounded shrink-0" />
                        <Skeleton className="h-3 flex-1 max-w-xs" />
                    </div>
                ))}

                {requirements.map((req) => (
                    <div key={req.id} className={cn("flex items-center gap-3 rounded-lg px-3 py-2 group", req.is_done ? "bg-success-light/50" : "bg-muted")}>
                        {detail.editingRequirementId === req.id ? (
                            <>
                                {req.is_done ? <CheckCircle2 className="h-4 w-4 text-success shrink-0" /> : <AlertCircle className="h-4 w-4 text-text-muted shrink-0" />}
                                <InlineInput edit={detail.editRequirement} className="flex-1" inputClassName="h-7 text-sm flex-1" buttonClassName="h-7 px-2 text-xs" />
                            </>
                        ) : (
                            <>
                                <Checkbox id={`req-${req.id}`} checked={!!req.is_done} disabled={!canToggle} onCheckedChange={() => detail.toggleRequirement(req)} />
                                <label htmlFor={`req-${req.id}`} className={cn("text-sm flex-1", canToggle && "cursor-pointer", req.is_done ? "line-through text-text-muted" : "text-text-dark")}>
                                    {req.content}
                                </label>
                                {canManage && (
                                    <>
                                        <Button variant="subtle" size="icon-xs" className="hover:text-primary hover:bg-transparent" onClick={() => detail.startEditRequirement(req)} aria-label={t(buttonsConstants.edit)}>
                                            <Pencil className="h-3 w-3" />
                                        </Button>
                                        <Button variant="subtle" size="icon-xs" className="hover:text-error hover:bg-transparent" onClick={() => detail.removeRequirement(req)} aria-label={t(buttonsConstants.delete)}>
                                            <X className="h-3 w-3" />
                                        </Button>
                                    </>
                                )}
                            </>
                        )}
                    </div>
                ))}

                {addRequirement.isEditing && (
                    <InlineInput edit={addRequirement} placeholder={t("Requirement")} submitLabel={buttonsConstants.add} inputClassName="h-8 text-sm" buttonClassName="h-8 px-3 text-xs" />
                )}

                {!isFetchingReqs && requirements.length === 0 && !addRequirement.isEditing && (
                    <p className="text-xs text-text-muted italic">{t("No requirements yet")}</p>
                )}
            </div>
        </div>
    );
};
