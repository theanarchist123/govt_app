"use client";

import { useApp } from "@/context/AppContext";
import { BlurFade, StaggerContainer, StaggerItem } from "@/components/animate-ui/blur-fade";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { User, MapPin, Briefcase, GraduationCap, IndianRupee, Users, Edit3, Moon, Sun } from "lucide-react";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
    const { profile, isDark, toggleTheme } = useApp();
    const router = useRouter();

    const profileFields = [
        { icon: User, label: "Name", value: profile.name || "Not provided", color: "text-royal bg-royal/10" },
        { icon: User, label: "Age", value: profile.age ? `${profile.age} years` : "Not provided", color: "text-emerald_glow bg-emerald_glow/10" },
        { icon: Users, label: "Gender", value: profile.gender ? profile.gender.charAt(0).toUpperCase() + profile.gender.slice(1) : "Not provided", color: "text-warning_amber bg-warning_amber/10" },
        { icon: MapPin, label: "State", value: profile.state || "Not provided", color: "text-royal bg-royal/10" },
        { icon: IndianRupee, label: "Annual Income", value: profile.income || "Not provided", color: "text-emerald_glow bg-emerald_glow/10" },
        { icon: Users, label: "Category", value: profile.category ? profile.category.toUpperCase() : "Not provided", color: "text-coral bg-coral/10" },
        { icon: Briefcase, label: "Occupation", value: profile.occupation ? profile.occupation.charAt(0).toUpperCase() + profile.occupation.slice(1) : "Not provided", color: "text-warning_amber bg-warning_amber/10" },
        { icon: GraduationCap, label: "Education", value: profile.education || "Not provided", color: "text-royal bg-royal/10" },
    ];

    return (
        <div className="min-h-dvh bg-background safe-top px-6 pt-6">
            {/* Header */}
            <BlurFade>
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-2xl font-outfit font-bold">My Profile</h1>
                        <p className="text-sm text-muted-foreground">Your eligibility details</p>
                    </div>
                    <button
                        onClick={toggleTheme}
                        className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center"
                    >
                        {isDark ? <Sun className="w-5 h-5 text-warning_amber" /> : <Moon className="w-5 h-5 text-royal" />}
                    </button>
                </div>
            </BlurFade>

            {/* Avatar Card */}
            <BlurFade delay={0.15}>
                <Card className="mb-6 overflow-hidden">
                    <div className="h-20 bg-gradient-to-r from-royal to-emerald_glow" />
                    <CardContent className="relative pt-0 -mt-10">
                        <div className="w-20 h-20 rounded-2xl bg-card border-4 border-background flex items-center justify-center text-3xl shadow-lg">
                            {profile.gender === "female" ? "👩" : profile.gender === "other" ? "🧑" : "👨"}
                        </div>
                        <h2 className="mt-3 text-xl font-outfit font-bold">
                            {profile.name || "Anonymous User"}
                        </h2>
                        <div className="flex items-center gap-2 mt-1">
                            <Badge variant="emerald">{profile.state || "India"}</Badge>
                            {profile.category && <Badge variant="royal">{profile.category.toUpperCase()}</Badge>}
                        </div>
                    </CardContent>
                </Card>
            </BlurFade>

            {/* Profile Details */}
            <StaggerContainer staggerDelay={0.08} initialDelay={0.3} className="space-y-3">
                {profileFields.map((field) => {
                    const Icon = field.icon;
                    return (
                        <StaggerItem key={field.label}>
                            <div className="flex items-center gap-4 p-4 rounded-xl border border-border/50 bg-card">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${field.color}`}>
                                    <Icon className="w-5 h-5" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-xs text-muted-foreground font-grotesk">{field.label}</p>
                                    <p className="text-sm font-medium">{field.value}</p>
                                </div>
                            </div>
                        </StaggerItem>
                    );
                })}
            </StaggerContainer>

            {/* Edit Button */}
            <BlurFade delay={0.8}>
                <Button
                    variant="glow"
                    size="lg"
                    className="w-full mt-6 font-outfit"
                    onClick={() => router.push("/form")}
                >
                    <Edit3 className="w-4 h-4 mr-2" />
                    Edit Profile
                </Button>
            </BlurFade>
        </div>
    );
}
