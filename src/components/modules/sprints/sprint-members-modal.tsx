import { Users } from "lucide-react";

import { Skeleton } from "@/atoms";
import { DataTable, EmptyState, Modal, ModalContent, ModalDescription, ModalHeader, ModalTitle, QueryBoundary, UserAvatar } from "@/components";
import { t } from "@/hooks";
import type { SprintMembersModalProps } from "@/interfaces";

/** Who is working in a sprint (anyone with a task there) and how their tasks stand. */
export const SprintMembersModal = ({ sprint, onClose, members }: SprintMembersModalProps) => (
    <Modal open={!!sprint} onOpenChange={(open) => { if (!open) onClose(); }}>
        <ModalContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
            <ModalHeader>
                <ModalTitle>{t("Members")}</ModalTitle>
                <ModalDescription>{sprint?.name}</ModalDescription>
            </ModalHeader>

            <div className="mt-4">
                <QueryBoundary
                    isLoading={members.isLoading && members.members.length === 0}
                    skeleton={<div className="space-y-3">{[...Array(4)].map((_, i) => <Skeleton key={i} className="h-7 w-full" />)}</div>}
                    isError={members.isError}
                    onRetry={members.refetch}
                    empty={members.members.length === 0}
                    emptyState={<EmptyState icon={Users} title={t("No one in this sprint yet")} description={t("People show here once they have a task in the sprint.")} />}
                >
                    <DataTable
                        rows={members.members}
                        rowKey={(m) => m.user.id}
                        emptyLabel={t("No one in this sprint yet")}
                        columns={[
                            { header: t("Person"), cell: (m) => <UserAvatar initials={m.user.avatar_initials} name={m.user.full_name} nameClassName="text-sm text-text-dark" /> },
                            { header: t("Tasks"), cell: (m) => m.tasks_total, align: "end" },
                            { header: t("Open"), cell: (m) => m.tasks_open, align: "end" },
                            { header: t("Done"), cell: (m) => m.tasks_done, align: "end" },
                            { header: t("Not Done"), cell: (m) => m.tasks_not_done, align: "end" },
                        ]}
                    />
                </QueryBoundary>
            </div>
        </ModalContent>
    </Modal>
);
