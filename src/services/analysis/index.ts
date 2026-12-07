import { apisData } from "@/constants";
import type { AnalysisBySection, AnalysisFiltersInterface, AnalysisSection } from "@/interfaces";
import { api } from "@/lib/api";

export const analysisService = {
    /** 🔒 `GET /analytics/{section}`: one section of the admin analysis page. */
    sectionHandler: <S extends AnalysisSection>(section: S, filters: AnalysisFiltersInterface) =>
        api.get<AnalysisBySection[S]>(apisData.analytics.section(section), filters),
};
