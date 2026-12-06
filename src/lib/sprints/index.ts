import type { CreateSprintPayloadInterface, SprintInterface } from "@/interfaces";
import { todayIso } from "@/utils";

export const buildEmptySprintForm = (): CreateSprintPayloadInterface => ({ name: "", start_date: todayIso(), end_date: "" });

/** Keep the current sprint if it is still among the candidates, otherwise pick the first candidate ("" when there are none). */
export const pickSprintId = (candidates: SprintInterface[], currentId: string): string =>
    currentId && candidates.some((s) => s.id === currentId) ? currentId : (candidates[0]?.id ?? "");
