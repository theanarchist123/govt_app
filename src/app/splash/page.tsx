"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { BubbleBackground } from "@/components/animate-ui/bubble-background";
import { Shield } from "lucide-react";

export default function SplashPage() {
    const router = useRouter();
    const [show, setShow] = useState(false);

    useEffect(() => {
        setShow(true);
        const timer = setTimeout(() => router.push("/language"), 3000);
        return () => clearTimeout(timer);
    }, [router]);

    return (
        <BubbleBackground
            className="min-h-dvh flex flex-col items-center justify-center bg-midnight"
            colors={["#2563EB", "#00C9A7", "#7C3AED"]}
            count={5}
        >
            <div className="flex flex-col items-center gap-6 px-8">
                {/* Animated Logo */}
                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={show ? { scale: 1, opacity: 1 } : {}}
                    transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
                    className="relative"
                >
                    <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-royal to-emerald_glow flex items-center justify-center shadow-2xl shadow-royal/30">
                        <Shield className="w-12 h-12 text-white" strokeWidth={1.5} />
                    </div>
                    <motion.div
                        className="absolute inset-0 rounded-3xl"
                        animate={{ boxShadow: ["0 0 0 0 rgba(0, 201, 167, 0)", "0 0 0 20px rgba(0, 201, 167, 0)", "0 0 0 40px rgba(0, 201, 167, 0)"] }}
                        transition={{ repeat: Infinity, duration: 2, ease: "easeOut" }}
                    />
                </motion.div>

                {/* App Name */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={show ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.6, duration: 0.6 }}
                    className="text-4xl font-outfit font-bold text-white tracking-tight"
                >
                    Jan<span className="text-emerald_glow">Seva</span>
                </motion.h1>

                {/* Tagline */}
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={show ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 1, duration: 0.6 }}
                    className="text-silver text-center text-sm font-inter max-w-[280px]"
                >
                    Discover government schemes tailored to your eligibility
                </motion.p>

                {/* Loading dots */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={show ? { opacity: 1 } : {}}
                    transition={{ delay: 1.5 }}
                    className="flex gap-1.5 mt-4"
                >
                    {[0, 1, 2].map((i) => (
                        <motion.div
                            key={i}
                            className="w-2 h-2 rounded-full bg-emerald_glow/60"
                            animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
                            transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.2 }}
                        />
                    ))}
                </motion.div>
            </div>
        </BubbleBackground>
    );
}
