"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { schemes, categories } from "@/data/schemes";
import { SchemeCard } from "@/components/features/SchemeCard";
import { BlurFade } from "@/components/animate-ui/blur-fade";
import { CountingNumber } from "@/components/animate-ui/counting-number";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Search, Sparkles } from "lucide-react";

export default function DashboardPage() {
    const [activeCategory, setActiveCategory] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");

    const filteredSchemes = schemes.filter((s) => {
        const matchesCategory = activeCategory === "All" || s.category === activeCategory;
        const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const topScheme = filteredSchemes[0];
    const restSchemes = filteredSchemes.slice(1);
    const avgScore = Math.round(schemes.reduce((sum, s) => sum + s.eligibilityScore, 0) / schemes.length);

    return (
        <div className="min-h-dvh bg-background safe-top">
            {/* Header */}
            <div className="px-6 pt-6 pb-4">
                <BlurFade delay={0.1}>
                    <div className="flex items-center justify-between mb-1">
                        <div>
                            <h1 className="text-2xl font-outfit font-bold">Discover</h1>
                            <p className="text-sm text-muted-foreground">Schemes matched to your profile</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald_glow/10">
                                <Sparkles className="w-3.5 h-3.5 text-emerald_glow" />
                                <CountingNumber value={schemes.length} className="text-sm font-bold text-emerald_glow" duration={1} />
                                <span className="text-xs text-emerald_glow">found</span>
                            </div>
                        </div>
                    </div>
                </BlurFade>

                {/* Search */}
                <BlurFade delay={0.2}>
                    <div className="relative mt-4">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search schemes..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full h-11 pl-10 pr-4 rounded-xl border border-input bg-card text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                        />
                    </div>
                </BlurFade>

                {/* Stats Bar */}
                <BlurFade delay={0.3}>
                    <div className="flex items-center gap-3 mt-4 p-3 rounded-xl bg-card border border-border/50">
                        <div className="flex-1 text-center">
                            <CountingNumber value={schemes.length} className="text-lg font-bold text-foreground" duration={1.5} />
                            <p className="text-[10px] text-muted-foreground font-grotesk">Schemes</p>
                        </div>
                        <div className="w-px h-8 bg-border" />
                        <div className="flex-1 text-center">
                            <CountingNumber value={avgScore} className="text-lg font-bold text-emerald_glow" duration={1.5} suffix="%" />
                            <p className="text-[10px] text-muted-foreground font-grotesk">Avg Match</p>
                        </div>
                        <div className="w-px h-8 bg-border" />
                        <div className="flex-1 text-center">
                            <CountingNumber value={categories.length - 1} className="text-lg font-bold text-royal" duration={1.5} />
                            <p className="text-[10px] text-muted-foreground font-grotesk">Categories</p>
                        </div>
                    </div>
                </BlurFade>
            </div>

            {/* Category Tabs */}
            <div className="px-6">
                <BlurFade delay={0.4}>
                    <div className="overflow-x-auto no-scrollbar -mx-6 px-6">
                        <div className="flex gap-2 py-2">
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => setActiveCategory(cat)}
                                    className={`px-4 py-2 rounded-full text-xs font-grotesk whitespace-nowrap transition-all duration-200 ${activeCategory === cat
                                            ? "bg-emerald_glow text-midnight font-semibold shadow-lg shadow-emerald_glow/20"
                                            : "bg-muted text-muted-foreground hover:bg-muted/80"
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>
                </BlurFade>
            </div>

            {/* Hero Card */}
            <div className="px-6 mt-4">
                {topScheme && <SchemeCard scheme={topScheme} variant="hero" />}
            </div>

            {/* Scheme List */}
            <div className="px-6 mt-4 space-y-3">
                <h2 className="text-sm font-outfit font-semibold text-muted-foreground uppercase tracking-wider">
                    All Matched Schemes
                </h2>
                {restSchemes.map((scheme, i) => (
                    <SchemeCard key={scheme.id} scheme={scheme} variant="compact" index={i} />
                ))}
                {filteredSchemes.length === 0 && (
                    <div className="text-center py-12 text-muted-foreground">
                        <p className="text-sm">No schemes found for this category</p>
                    </div>
                )}
            </div>
        </div>
    );
}
