import { Card, CardContent, CardHeader, CardTitle } from "@/atoms";
import type { AnalysisPanelProps } from "@/interfaces";
import { cn } from "@/utils";

/** A titled card holding one table or chart of an analysis tab. */
export const AnalysisPanel = ({ title, children, className }: AnalysisPanelProps) => (
    <Card className={cn("hover:shadow-sm", className)}>
        <CardHeader className="pb-3"><CardTitle className="text-base">{title}</CardTitle></CardHeader>
        <CardContent>{children}</CardContent>
    </Card>
);
