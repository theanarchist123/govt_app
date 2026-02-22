"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useSpring, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

interface CountingNumberProps {
    value: number;
    duration?: number;
    className?: string;
    suffix?: string;
    prefix?: string;
}

export function CountingNumber({
    value,
    duration = 2,
    className,
    suffix = "",
    prefix = "",
}: CountingNumberProps) {
    const spring = useSpring(0, {
        duration: duration * 1000,
        bounce: 0,
    });

    const display = useTransform(spring, (current) =>
        Math.round(current).toString()
    );

    const [displayValue, setDisplayValue] = useState("0");

    useEffect(() => {
        spring.set(value);
        const unsubscribe = display.on("change", (v) => setDisplayValue(v));
        return () => unsubscribe();
    }, [value, spring, display]);

    return (
        <span className={cn("tabular-nums font-grotesk", className)}>
            {prefix}
            {displayValue}
            {suffix}
        </span>
    );
}
