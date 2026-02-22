"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface Bubble {
    x: number;
    y: number;
    size: number;
    speedX: number;
    speedY: number;
    color: string;
    opacity: number;
}

interface BubbleBackgroundProps {
    className?: string;
    colors?: string[];
    count?: number;
    children?: React.ReactNode;
}

export function BubbleBackground({
    className,
    colors = ["#2563EB", "#00C9A7", "#7C3AED", "#F59E0B"],
    count = 6,
    children,
}: BubbleBackgroundProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const bubblesRef = useRef<Bubble[]>([]);
    const animRef = useRef<number>(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const resize = () => {
            canvas.width = canvas.offsetWidth * window.devicePixelRatio;
            canvas.height = canvas.offsetHeight * window.devicePixelRatio;
            ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
        };
        resize();
        window.addEventListener("resize", resize);

        // Initialize bubbles
        bubblesRef.current = Array.from({ length: count }, () => ({
            x: Math.random() * canvas.offsetWidth,
            y: Math.random() * canvas.offsetHeight,
            size: 80 + Math.random() * 200,
            speedX: (Math.random() - 0.5) * 0.5,
            speedY: (Math.random() - 0.5) * 0.5,
            color: colors[Math.floor(Math.random() * colors.length)],
            opacity: 0.15 + Math.random() * 0.15,
        }));

        const animate = () => {
            const w = canvas.offsetWidth;
            const h = canvas.offsetHeight;
            ctx.clearRect(0, 0, w, h);

            bubblesRef.current.forEach((bubble) => {
                bubble.x += bubble.speedX;
                bubble.y += bubble.speedY;

                if (bubble.x < -bubble.size) bubble.x = w + bubble.size;
                if (bubble.x > w + bubble.size) bubble.x = -bubble.size;
                if (bubble.y < -bubble.size) bubble.y = h + bubble.size;
                if (bubble.y > h + bubble.size) bubble.y = -bubble.size;

                const gradient = ctx.createRadialGradient(
                    bubble.x,
                    bubble.y,
                    0,
                    bubble.x,
                    bubble.y,
                    bubble.size
                );
                gradient.addColorStop(0, bubble.color + Math.round(bubble.opacity * 255).toString(16).padStart(2, "0"));
                gradient.addColorStop(1, bubble.color + "00");

                ctx.beginPath();
                ctx.arc(bubble.x, bubble.y, bubble.size, 0, Math.PI * 2);
                ctx.fillStyle = gradient;
                ctx.fill();
            });

            animRef.current = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            window.removeEventListener("resize", resize);
            cancelAnimationFrame(animRef.current);
        };
    }, [colors, count]);

    return (
        <div className={cn("relative overflow-hidden", className)}>
            <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full"
                style={{ filter: "blur(60px)" }}
            />
            <div className="relative z-10">{children}</div>
        </div>
    );
}
