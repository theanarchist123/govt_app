"use client";

import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { BlurFade, StaggerContainer, StaggerItem } from "@/components/animate-ui/blur-fade";
import { Search, Shield, Zap, ArrowRight } from "lucide-react";

const features = [
    {
        icon: Search,
        title: "Smart Discovery",
        desc: "AI-powered scheme matching",
        color: "text-royal bg-royal/10",
    },
    {
        icon: Shield,
        title: "Verified Data",
        desc: "Official government sources",
        color: "text-emerald_glow bg-emerald_glow/10",
    },
    {
        icon: Zap,
        title: "Instant Results",
        desc: "Get matched in seconds",
        color: "text-warning_amber bg-warning_amber/10",
    },
];

export default function WelcomePage() {
    const router = useRouter();

    return (
        <div className="min-h-dvh flex flex-col bg-background safe-top safe-bottom">
            {/* Hero Section */}
            <div className="flex-1 flex flex-col items-center justify-center px-6 pt-12">
                {/* Illustration */}
                <BlurFade delay={0.1}>
                    <div className="relative w-48 h-48 mb-8">
                        <div className="absolute inset-0 bg-gradient-to-br from-royal/20 to-emerald_glow/20 rounded-full animate-pulse-glow" />
                        <div className="absolute inset-4 bg-gradient-to-br from-royal/10 to-emerald_glow/10 rounded-full flex items-center justify-center">
                            <div className="text-7xl">🇮🇳</div>
                        </div>
                    </div>
                </BlurFade>

                {/* Heading */}
                <BlurFade delay={0.3}>
                    <h1 className="text-3xl font-outfit font-bold text-center mb-3 leading-tight">
                        Your Rights,{" "}
                        <span className="gradient-text">Simplified</span>
                    </h1>
                </BlurFade>

                <BlurFade delay={0.5}>
                    <p className="text-center text-muted-foreground text-sm max-w-[300px] leading-relaxed mb-10">
                        Answer a few questions and discover every government scheme you&apos;re eligible for — instantly.
                    </p>
                </BlurFade>

                {/* Feature Pills */}
                <StaggerContainer className="flex flex-col gap-3 w-full max-w-sm" staggerDelay={0.15} initialDelay={0.6}>
                    {features.map((f) => (
                        <StaggerItem key={f.title}>
                            <div className="flex items-center gap-4 p-4 rounded-xl border border-border/50 bg-card/50">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${f.color}`}>
                                    <f.icon className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="text-sm font-outfit font-semibold">{f.title}</h3>
                                    <p className="text-xs text-muted-foreground">{f.desc}</p>
                                </div>
                            </div>
                        </StaggerItem>
                    ))}
                </StaggerContainer>
            </div>

            {/* CTA */}
            <div className="px-6 pb-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2, duration: 0.5 }}
                >
                    <Button
                        variant="glow"
                        size="lg"
                        className="w-full text-base font-outfit"
                        onClick={() => router.push("/form")}
                    >
                        Get Started
                        <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                </motion.div>
            </div>
        </div>
    );
}
