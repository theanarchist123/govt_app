"use client";

import { useParams, useRouter } from "next/navigation";
import { schemes } from "@/data/schemes";
import { motion } from "motion/react";
import { BlurFade, StaggerContainer, StaggerItem } from "@/components/animate-ui/blur-fade";
import { EligibilityGauge } from "@/components/features/EligibilityGauge";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
    ArrowLeft,
    ExternalLink,
    FileText,
    CheckCircle2,
    ClipboardList,
    Info,
    HandHelping,
} from "lucide-react";

export default function SchemeDetailPage() {
    const params = useParams();
    const router = useRouter();
    const scheme = schemes.find((s) => s.id === params.id);

    if (!scheme) {
        return (
            <div className="min-h-dvh flex items-center justify-center bg-background">
                <p className="text-muted-foreground">Scheme not found</p>
            </div>
        );
    }

    return (
        <div className="min-h-dvh bg-background safe-top safe-bottom">
            {/* Header */}
            <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border/50">
                <div className="flex items-center gap-3 px-4 py-3">
                    <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => router.back()}
                        className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </motion.button>
                    <div className="flex-1 min-w-0">
                        <h1 className="text-sm font-outfit font-semibold truncate">{scheme.name}</h1>
                        <p className="text-xs text-muted-foreground">{scheme.category}</p>
                    </div>
                </div>
            </div>

            <div className="px-6 pt-6">
                {/* Hero Section */}
                <BlurFade>
                    <Card className="overflow-hidden mb-6">
                        <div className="h-2 bg-gradient-to-r from-royal to-emerald_glow" />
                        <CardContent className="pt-6">
                            <div className="flex items-start gap-4">
                                <div className="text-4xl">{scheme.icon}</div>
                                <div className="flex-1">
                                    <h1 className="text-xl font-outfit font-bold leading-tight mb-2">
                                        {scheme.name}
                                    </h1>
                                    <Badge variant="emerald">{scheme.category}</Badge>
                                </div>
                            </div>

                            <p className="text-sm text-muted-foreground mt-4 leading-relaxed">
                                {scheme.description}
                            </p>

                            <Separator className="my-4" />

                            <div className="flex items-center justify-around">
                                <div className="flex flex-col items-center">
                                    <EligibilityGauge score={scheme.eligibilityScore} size={72} />
                                </div>
                                <div className="flex flex-col items-center gap-1">
                                    <HandHelping className="w-6 h-6 text-emerald_glow" />
                                    <p className="text-xs font-grotesk text-muted-foreground">Benefits</p>
                                    <p className="text-xs font-semibold text-center max-w-[120px]">{scheme.benefits}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </BlurFade>

                {/* Animated Accordion Sections */}
                <BlurFade delay={0.2}>
                    <Accordion type="multiple" defaultValue={["eligibility", "documents"]} className="space-y-2">
                        <AccordionItem value="eligibility" className="rounded-xl border bg-card px-4">
                            <AccordionTrigger className="text-sm font-outfit font-semibold">
                                <span className="flex items-center gap-2">
                                    <ClipboardList className="w-4 h-4 text-royal" />
                                    Eligibility Criteria
                                </span>
                            </AccordionTrigger>
                            <AccordionContent>
                                <div className="space-y-2">
                                    {scheme.eligibilityCriteria.map((criteria, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: i * 0.1 }}
                                            className="flex items-start gap-2"
                                        >
                                            <CheckCircle2 className="w-4 h-4 text-emerald_glow mt-0.5 flex-shrink-0" />
                                            <p className="text-sm text-muted-foreground">{criteria}</p>
                                        </motion.div>
                                    ))}
                                </div>
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="documents" className="rounded-xl border bg-card px-4">
                            <AccordionTrigger className="text-sm font-outfit font-semibold">
                                <span className="flex items-center gap-2">
                                    <FileText className="w-4 h-4 text-warning_amber" />
                                    Documents Required
                                </span>
                            </AccordionTrigger>
                            <AccordionContent>
                                <div className="space-y-2">
                                    {scheme.documentsRequired.map((doc, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: i * 0.1 }}
                                            className="flex items-center gap-2 p-2 rounded-lg bg-muted/50"
                                        >
                                            <div className="w-6 h-6 rounded-md bg-warning_amber/10 flex items-center justify-center">
                                                <span className="text-xs font-grotesk font-bold text-warning_amber">{i + 1}</span>
                                            </div>
                                            <p className="text-sm">{doc}</p>
                                        </motion.div>
                                    ))}
                                </div>
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="apply" className="rounded-xl border bg-card px-4">
                            <AccordionTrigger className="text-sm font-outfit font-semibold">
                                <span className="flex items-center gap-2">
                                    <Info className="w-4 h-4 text-emerald_glow" />
                                    How to Apply
                                </span>
                            </AccordionTrigger>
                            <AccordionContent>
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                    {scheme.howToApply}
                                </p>
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </BlurFade>

                {/* Apply Button */}
                <BlurFade delay={0.4}>
                    <div className="mt-6 pb-8 space-y-3">
                        <Button
                            variant="glow"
                            size="lg"
                            className="w-full font-outfit"
                            onClick={() => window.open(scheme.officialLink, "_blank")}
                        >
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Apply on Official Portal
                        </Button>
                        <Button
                            variant="outline"
                            size="lg"
                            className="w-full font-outfit"
                            onClick={() => router.back()}
                        >
                            Back to Schemes
                        </Button>
                    </div>
                </BlurFade>
            </div>
        </div>
    );
}
