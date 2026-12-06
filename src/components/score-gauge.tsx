import { SCORE_GAUGE_COLORS, SCORE_GAUGE_SIZES } from "@/constants/components/score-gauge";
import { useCountUp } from "@/hooks";
import { getScoreStatus } from "@/lib/dashboard";
import { cn } from "@/utils";
import type { ScoreGaugeProps } from "@/interfaces";

export const ScoreGauge = ({ score, size = "md", label }: ScoreGaugeProps) => {
    const color = SCORE_GAUGE_COLORS[getScoreStatus(score)];
    const s = SCORE_GAUGE_SIZES[size];
    const animatedScore = useCountUp(score, 1000);
    const animatedAngle = (animatedScore / 100) * 360;

    return (
        <div
            className={cn("relative flex items-center justify-center rounded-full transition-shadow", s.container)}
            style={{ background: `conic-gradient(${color} ${animatedAngle}deg, var(--raw-border) ${animatedAngle}deg)` }}
        >
            <div className={cn("absolute rounded-full bg-card flex flex-col items-center justify-center", s.inner)}>
                <span className={cn("font-bold text-text-dark tabular-nums", s.text)}>{animatedScore}</span>
                {label && <span className={cn("text-text-muted font-medium", s.label)}>{label}</span>}
            </div>
        </div>
    );
};
