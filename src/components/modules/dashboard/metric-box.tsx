import { Card, CardContent } from "@/atoms";
import { useCountUp } from "@/hooks";
import type { MetricBoxProps } from "@/interfaces";

/** One dashboard number, counted up when it appears; "—" when there is nothing to measure. */
export const MetricBox = ({ label, value, suffix }: MetricBoxProps) => {
    const animated = useCountUp(Math.round((value ?? 0) * 10) / 10);
    return (
        <Card>
            <CardContent className="p-4">
                <p className="text-xs text-text-muted mb-1">{label}</p>
                <p className="text-2xl font-semibold text-text-dark">{value === null ? "—" : <>{animated}{suffix}</>}</p>
            </CardContent>
        </Card>
    );
};
