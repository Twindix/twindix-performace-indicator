import type { CreateProjectPayloadInterface } from "@/interfaces";
import { todayIso } from "@/utils";

export const buildEmptyProjectForm = (): CreateProjectPayloadInterface => ({
    name: "",
    description: "",
    start_date: todayIso(),
    end_date: "",
    status: "planning",
});
