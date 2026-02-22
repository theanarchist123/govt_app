"use client";

import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { useApp } from "@/context/AppContext";
import { Globe, Languages } from "lucide-react";

export default function LanguagePage() {
    const router = useRouter();
    const { setLanguage } = useApp();

    const handleSelect = (lang: "en" | "hi") => {
        setLanguage(lang);
        router.push("/welcome");
    };

    return (
        <div className="min-h-dvh flex flex-col items-center justify-center bg-background px-6">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col items-center gap-3 mb-12"
            >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-royal/20 to-emerald_glow/20 flex items-center justify-center">
                    <Globe className="w-8 h-8 text-emerald_glow" />
                </div>
                <h1 className="text-2xl font-outfit font-bold text-foreground">
                    Choose Language
                </h1>
                <p className="text-sm text-muted-foreground text-center">
                    Select your preferred language
                </p>
            </motion.div>

            {/* Language Cards */}
            <div className="flex flex-col gap-4 w-full max-w-sm">
                <motion.button
                    initial={{ opacity: 0, x: -30, filter: "blur(10px)" }}
                    animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                    whileTap={{ scale: 0.97 }}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => handleSelect("en")}
                    className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card p-6 text-left transition-all duration-300 hover:border-royal/50 hover:shadow-xl hover:shadow-royal/10"
                >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-royal/10 to-transparent rounded-bl-full transition-all duration-300 group-hover:w-32 group-hover:h-32" />
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-royal/10 flex items-center justify-center text-2xl">
                            🇬🇧
                        </div>
                        <div>
                            <h2 className="text-lg font-outfit font-semibold text-foreground group-hover:text-royal transition-colors">
                                English
                            </h2>
                            <p className="text-sm text-muted-foreground">
                                Continue in English
                            </p>
                        </div>
                    </div>
                </motion.button>

                <motion.button
                    initial={{ opacity: 0, x: 30, filter: "blur(10px)" }}
                    animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                    whileTap={{ scale: 0.97 }}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => handleSelect("hi")}
                    className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card p-6 text-left transition-all duration-300 hover:border-emerald_glow/50 hover:shadow-xl hover:shadow-emerald_glow/10"
                >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-emerald_glow/10 to-transparent rounded-bl-full transition-all duration-300 group-hover:w-32 group-hover:h-32" />
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-emerald_glow/10 flex items-center justify-center text-2xl">
                            🇮🇳
                        </div>
                        <div>
                            <h2 className="text-lg font-outfit font-semibold text-foreground group-hover:text-emerald_glow transition-colors">
                                हिन्दी
                            </h2>
                            <p className="text-sm text-muted-foreground">
                                हिन्दी में जारी रखें
                            </p>
                        </div>
                    </div>
                </motion.button>
            </div>
        </div>
    );
}
