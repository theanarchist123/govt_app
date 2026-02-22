"use client";

import { motion } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EligibilityGauge } from "./EligibilityGauge";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

import { Scheme } from "@/data/schemes";

interface SchemeCardProps {
    scheme: Scheme;
    variant?: "hero" | "compact";
    index?: number;
}

const categoryVariant: Record<string, "emerald" | "royal" | "amber"> = {
    "Education": "royal",
    "Healthcare": "emerald",
    "Agriculture": "emerald",
    "Housing": "amber",
    "Employment": "royal",
    "Women & Child": "amber",
    "Financial": "emerald",
    "Social Security": "royal",
};

export function SchemeCard({ scheme, variant = "compact", index = 0 }: SchemeCardProps) {
    if (variant === "hero") {
        return (
            <motion.div
                initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.6, delay: 0.1 }}
            >
                <Link href={`/scheme/${scheme.id}`}>
                    <Card className="relative overflow-hidden bg-gradient-to-br from-royal/10 via-emerald_glow/5 to-transparent border-royal/20 hover:border-royal/40 transition-all duration-500 hover:shadow-xl hover:shadow-royal/10 group cursor-pointer">
                        <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-emerald_glow/10 to-transparent rounded-bl-full" />
                        <CardHeader className="pb-3">
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <Badge variant={categoryVariant[scheme.category] || "emerald"} className="mb-3">
                                        {scheme.category}
                                    </Badge>
                                    <CardTitle className="text-2xl leading-tight mb-2 group-hover:text-royal transition-colors">
                                        {scheme.icon} {scheme.name}
                                    </CardTitle>
                                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                                        {scheme.description}
                                    </p>
                                </div>
                                <div className="ml-4 flex-shrink-0">
                                    <EligibilityGauge score={scheme.eligibilityScore} size={80} />
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="pt-0">
                            <div className="flex items-center justify-between">
                                <p className="text-xs text-muted-foreground">{scheme.benefits}</p>
                                <motion.div
                                    className="flex items-center gap-1 text-sm font-medium text-royal"
                                    whileHover={{ x: 4 }}
                                >
                                    View Details <ArrowRight className="w-4 h-4" />
                                </motion.div>
                            </div>
                        </CardContent>
                    </Card>
                </Link>
            </motion.div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
        >
            <Link href={`/scheme/${scheme.id}`}>
                <Card className="hover:border-emerald_glow/30 transition-all duration-300 hover:shadow-lg hover:shadow-emerald_glow/5 cursor-pointer group">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-4">
                            <div className="flex-shrink-0">
                                <EligibilityGauge score={scheme.eligibilityScore} size={52} showLabel={false} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="text-lg">{scheme.icon}</span>
                                    <h3 className="font-outfit font-semibold text-sm truncate group-hover:text-emerald_glow transition-colors">
                                        {scheme.name}
                                    </h3>
                                </div>
                                <p className="text-xs text-muted-foreground line-clamp-1">
                                    {scheme.description}
                                </p>
                                <Badge
                                    variant={categoryVariant[scheme.category] || "emerald"}
                                    className="mt-2 text-[10px]"
                                >
                                    {scheme.category}
                                </Badge>
                            </div>
                            <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-emerald_glow transition-colors flex-shrink-0" />
                        </div>
                    </CardContent>
                </Card>
            </Link>
        </motion.div>
    );
}
