import type { AnalysisSectionViewProps } from "@/interfaces";

import { DeadlinesSection } from "./deadlines-section";
import { DeliverySection } from "./delivery-section";
import { EstimationSection } from "./estimation-section";
import { FlowSection } from "./flow-section";
import { ProgressSection } from "./progress-section";
import { PeopleSection } from "./people-section";
import { QualitySection } from "./quality-section";

/** Draws whichever section's data was loaded. */
export const AnalysisSectionView = ({ data }: AnalysisSectionViewProps) => {
    switch (data.section) {
        case "delivery": return <DeliverySection data={data} />;
        case "flow": return <FlowSection data={data} />;
        case "deadlines": return <DeadlinesSection data={data} />;
        case "estimation": return <EstimationSection data={data} />;
        case "quality": return <QualitySection data={data} />;
        case "people": return <PeopleSection data={data} />;
        case "progress": return <ProgressSection data={data} />;
    }
};
