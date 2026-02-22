"use client";

import { motion, HTMLMotionProps } from "motion/react";
import { cn } from "@/lib/utils";

interface AnimatedButtonProps extends HTMLMotionProps<"button"> {
    children: React.ReactNode;
    className?: string;
    variant?: "press" | "glow" | "shine";
}

export function AnimatedButton({
    children,
    className,
    variant = "press",
    ...props
}: AnimatedButtonProps) {
    const variants = {
        press: {
            whileTap: { scale: 0.95 },
            whileHover: { scale: 1.02 },
        },
        glow: {
            whileTap: { scale: 0.95 },
            whileHover: {
                scale: 1.02,
                boxShadow: "0 0 30px rgba(0, 201, 167, 0.4)",
            },
        },
        shine: {
            whileTap: { scale: 0.95 },
            whileHover: { scale: 1.02 },
        },
    };

    return (
        <motion.button
            className={cn(
                "relative overflow-hidden rounded-xl font-medium transition-colors",
                variant === "shine" && "after:absolute after:inset-0 after:bg-gradient-to-r after:from-transparent after:via-white/20 after:to-transparent after:translate-x-[-200%] hover:after:translate-x-[200%] after:transition-transform after:duration-700",
                className
            )}
            {...variants[variant]}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
            {...props}
        >
            {children}
        </motion.button>
    );
}
