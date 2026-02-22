"use client";

import { schemes } from "@/data/schemes";
import { useApp } from "@/context/AppContext";
import { BlurFade, StaggerContainer, StaggerItem } from "@/components/animate-ui/blur-fade";
import { CountingNumber } from "@/components/animate-ui/counting-number";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { EligibilityGauge } from "@/components/features/EligibilityGauge";
import { Download, Share2, FileText, CheckCircle2, AlertCircle } from "lucide-react";

export default function ReportPage() {
    const { profile } = useApp();

    const highMatch = schemes.filter((s) => s.eligibilityScore >= 75);
    const medMatch = schemes.filter((s) => s.eligibilityScore >= 50 && s.eligibilityScore < 75);
    const lowMatch = schemes.filter((s) => s.eligibilityScore < 50);
    const avgScore = Math.round(schemes.reduce((sum, s) => sum + s.eligibilityScore, 0) / schemes.length);

    const handleShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: "JanSeva — My Eligibility Report",
                    text: `I'm eligible for ${schemes.length} government schemes with an average match of ${avgScore}%! Check your eligibility on JanSeva.`,
                    url: window.location.origin,
                });
            } catch (e) {
                // User cancelled share
            }
        }
    };

    return (
        <div className="min-h-dvh bg-background safe-top px-6 pt-6">
            {/* Header */}
            <BlurFade>
                <h1 className="text-2xl font-outfit font-bold">Eligibility Report</h1>
                <p className="text-sm text-muted-foreground mb-6">Your personalized scheme analysis</p>
            </BlurFade>

            {/* Summary Card */}
            <BlurFade delay={0.15}>
                <Card className="mb-6 overflow-hidden">
                    <div className="h-2 bg-gradient-to-r from-royal to-emerald_glow" />
                    <CardContent className="pt-6">
                        <div className="flex items-center gap-6">
                            <EligibilityGauge score={avgScore} size={90} />
                            <div className="flex-1">
                                <h2 className="text-lg font-outfit font-bold mb-1">Overall Score</h2>
                                <p className="text-xs text-muted-foreground mb-3">
                                    Based on your profile as {profile.name || "user"}
                                </p>
                                <div className="flex items-center gap-2 flex-wrap">
                                    <Badge variant="emerald" className="gap-1">
                                        <CheckCircle2 className="w-3 h-3" />
                                        {highMatch.length} High
                                    </Badge>
                                    <Badge variant="amber" className="gap-1">
                                        <AlertCircle className="w-3 h-3" />
                                        {medMatch.length} Medium
                                    </Badge>
                                    <Badge variant="outline" className="gap-1 text-coral">
                                        {lowMatch.length} Low
                                    </Badge>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </BlurFade>

            {/* Breakdown */}
            <BlurFade delay={0.3}>
                <h2 className="text-sm font-outfit font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                    Scheme Breakdown
                </h2>
            </BlurFade>

            <StaggerContainer staggerDelay={0.06} initialDelay={0.4} className="space-y-2">
                {schemes
                    .sort((a, b) => b.eligibilityScore - a.eligibilityScore)
                    .map((scheme) => (
                        <StaggerItem key={scheme.id}>
                            <div className="flex items-center gap-3 p-3 rounded-xl border border-border/50 bg-card">
                                <span className="text-lg flex-shrink-0">{scheme.icon}</span>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium truncate">{scheme.name}</p>
                                    <p className="text-[10px] text-muted-foreground">{scheme.category}</p>
                                </div>
                                <div className="flex items-center gap-1 flex-shrink-0">
                                    <div
                                        className={`w-2 h-2 rounded-full ${scheme.eligibilityScore >= 75
                                                ? "bg-success"
                                                : scheme.eligibilityScore >= 50
                                                    ? "bg-warning_amber"
                                                    : "bg-coral"
                                            }`}
                                    />
                                    <span className="text-sm font-grotesk font-bold">
                                        {scheme.eligibilityScore}%
                                    </span>
                                </div>
                            </div>
                        </StaggerItem>
                    ))}
            </StaggerContainer>

            {/* Action Buttons */}
            <BlurFade delay={0.8}>
                <div className="flex gap-3 mt-6">
                    <Button variant="glow" size="lg" className="flex-1 font-outfit" onClick={handleShare}>
                        <Share2 className="w-4 h-4 mr-2" />
                        Share
                    </Button>
                    <Button variant="outline" size="lg" className="flex-1 font-outfit">
                        <Download className="w-4 h-4 mr-2" />
                        Download
                    </Button>
                </div>
            </BlurFade>
        </div>
    );
}
