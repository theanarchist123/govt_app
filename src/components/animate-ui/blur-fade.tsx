"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface BlurFadeProps {
    children: React.ReactNode;
    className?: string;
    delay?: number;
    duration?: number;
    yOffset?: number;
    blur?: string;
}

export function BlurFade({
    children,
    className,
    delay = 0,
    duration = 0.4,
    yOffset = 12,
    blur = "6px",
}: BlurFadeProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: yOffset, filter: `blur(${blur})` }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration, delay, ease: "easeOut" }}
            className={cn(className)}
        >
            {children}
        </motion.div>
    );
}

interface StaggerContainerProps {
    children: React.ReactNode;
    className?: string;
    staggerDelay?: number;
    initialDelay?: number;
}

export function StaggerContainer({
    children,
    className,
    staggerDelay = 0.1,
    initialDelay = 0,
}: StaggerContainerProps) {
    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={{
                hidden: {},
                visible: {
                    transition: {
                        staggerChildren: staggerDelay,
                        delayChildren: initialDelay,
                    },
                },
            }}
            className={cn(className)}
        >
            {children}
        </motion.div>
    );
}

export function StaggerItem({
    children,
    className,
}: {
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <motion.div
            variants={{
                hidden: { opacity: 0, y: 20, filter: "blur(8px)" },
                visible: { opacity: 1, y: 0, filter: "blur(0px)" },
            }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className={cn(className)}
        >
            {children}
        </motion.div>
    );
}
