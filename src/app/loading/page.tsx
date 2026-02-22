"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { BubbleBackground } from "@/components/animate-ui/bubble-background";
import { CountingNumber } from "@/components/animate-ui/counting-number";

const loadingTexts = [
    "Scanning government databases...",
    "Matching your profile...",
    "Analyzing eligibility criteria...",
    "Calculating match scores...",
    "Preparing your results...",
];

export default function LoadingPage() {
    const router = useRouter();
    const [progress, setProgress] = useState(0);
    const [textIndex, setTextIndex] = useState(0);

    useEffect(() => {
        const progressInterval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(progressInterval);
                    return 100;
                }
                return prev + 1;
            });
        }, 50);

        const textInterval = setInterval(() => {
            setTextIndex((prev) => (prev + 1) % loadingTexts.length);
        }, 1200);

        const navTimeout = setTimeout(() => {
            router.push("/dashboard");
        }, 5500);

        return () => {
            clearInterval(progressInterval);
            clearInterval(textInterval);
            clearTimeout(navTimeout);
        };
    }, [router]);

    return (
        <BubbleBackground
            className="min-h-dvh flex flex-col items-center justify-center bg-midnight"
            colors={["#2563EB", "#00C9A7", "#7C3AED", "#F59E0B"]}
            count={8}
        >
            <div className="flex flex-col items-center gap-8 px-8">
                {/* Animated scanning icon */}
                <motion.div
                    className="relative w-32 h-32"
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
                >
                    <svg viewBox="0 0 128 128" className="w-full h-full">
                        <circle
                            cx="64"
                            cy="64"
                            r="56"
                            fill="none"
                            stroke="rgba(0, 201, 167, 0.1)"
                            strokeWidth="4"
                        />
                        <motion.circle
                            cx="64"
                            cy="64"
                            r="56"
                            fill="none"
                            stroke="url(#gradient)"
                            strokeWidth="4"
                            strokeLinecap="round"
                            strokeDasharray="351.86"
                            initial={{ strokeDashoffset: 351.86 }}
                            animate={{ strokeDashoffset: 0 }}
                            transition={{ duration: 5, ease: "easeInOut" }}
                        />
                        <defs>
                            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#2563EB" />
                                <stop offset="100%" stopColor="#00C9A7" />
                            </linearGradient>
                        </defs>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <CountingNumber
                            value={progress}
                            className="text-3xl font-bold text-white"
                            suffix="%"
                            duration={5}
                        />
                    </div>
                </motion.div>

                {/* Scanning text with typewriter effect */}
                <motion.div className="h-6 flex items-center">
                    <motion.p
                        key={textIndex}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="text-sm text-silver font-grotesk text-center"
                    >
                        {loadingTexts[textIndex]}
                    </motion.p>
                </motion.div>

                {/* Progress bar */}
                <div className="w-64 h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-gradient-to-r from-royal to-emerald_glow rounded-full"
                        initial={{ width: "0%" }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.1 }}
                    />
                </div>
            </div>
        </BubbleBackground>
    );
}
