"use client";

import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { cn } from "@/lib/utils";

interface EligibilityGaugeProps {
    score: number;
    size?: number;
    showLabel?: boolean;
    className?: string;
}

function getScoreColor(score: number) {
    if (score >= 75) return { path: "#4ADE80", trail: "rgba(74, 222, 128, 0.1)", text: "#4ADE80" };
    if (score >= 50) return { path: "#FBBF24", trail: "rgba(251, 191, 36, 0.1)", text: "#FBBF24" };
    return { path: "#F87171", trail: "rgba(248, 113, 113, 0.1)", text: "#F87171" };
}

export function EligibilityGauge({
    score,
    size = 70,
    showLabel = true,
    className,
}: EligibilityGaugeProps) {
    const colors = getScoreColor(score);

    return (
        <div className={cn("flex flex-col items-center gap-1", className)} style={{ width: size }}>
            <CircularProgressbar
                value={score}
                text={`${score}%`}
                styles={buildStyles({
                    textSize: "28px",
                    pathColor: colors.path,
                    textColor: colors.text,
                    trailColor: colors.trail,
                    pathTransitionDuration: 1.2,
                    strokeLinecap: "round",
                })}
                strokeWidth={10}
            />
            {showLabel && (
                <span className="text-[10px] font-grotesk text-muted-foreground">
                    Match
                </span>
            )}
        </div>
    );
}
