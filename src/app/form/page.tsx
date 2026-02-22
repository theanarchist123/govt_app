"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { useApp } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { VoiceMicButton } from "@/components/features/VoiceMicButton";
import { useSpeechToText } from "@/hooks/useSpeechToText";
import { ArrowLeft, ArrowRight, User, MapPin, Briefcase } from "lucide-react";

const steps = [
    { id: 1, title: "Personal Info", icon: User },
    { id: 2, title: "Location & Income", icon: MapPin },
    { id: 3, title: "Occupation", icon: Briefcase },
];

const states = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
    "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
    "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya",
    "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim",
    "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
];

export default function FormPage() {
    const router = useRouter();
    const { setProfile, setOnboardingComplete, language } = useApp();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: "",
        age: "",
        gender: "",
        state: "",
        income: "",
        occupation: "",
        category: "",
        education: "",
    });

    const speech = useSpeechToText(language === "hi" ? "hi-IN" : "en-IN");

    const update = (key: string, value: string) => {
        setFormData((prev) => ({ ...prev, [key]: value }));
    };

    const progress = (step / 3) * 100;

    const handleSubmit = () => {
        setProfile(formData);
        setOnboardingComplete(true);
        router.push("/loading");
    };

    const canProceed = () => {
        if (step === 1) return formData.name && formData.age && formData.gender;
        if (step === 2) return formData.state && formData.income;
        if (step === 3) return formData.occupation;
        return false;
    };

    return (
        <div className="min-h-dvh flex flex-col bg-background safe-top safe-bottom">
            {/* Header */}
            <div className="px-6 pt-6 pb-4">
                <div className="flex items-center gap-3 mb-6">
                    {step > 1 && (
                        <motion.button
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            onClick={() => setStep((s) => s - 1)}
                            className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center"
                        >
                            <ArrowLeft className="w-5 h-5 text-muted-foreground" />
                        </motion.button>
                    )}
                    <div className="flex-1">
                        <h1 className="text-xl font-outfit font-bold">Tell Us About You</h1>
                        <p className="text-xs text-muted-foreground">Step {step} of 3 · {steps[step - 1].title}</p>
                    </div>
                </div>
                <Progress value={progress} className="h-2" />

                {/* Step indicators */}
                <div className="flex items-center justify-center gap-8 mt-6">
                    {steps.map((s) => {
                        const Icon = s.icon;
                        const isActive = s.id === step;
                        const isDone = s.id < step;
                        return (
                            <motion.div
                                key={s.id}
                                className="flex flex-col items-center gap-1"
                                animate={{ scale: isActive ? 1.1 : 1 }}
                            >
                                <div
                                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${isActive
                                            ? "bg-emerald_glow/15 text-emerald_glow shadow-lg shadow-emerald_glow/20"
                                            : isDone
                                                ? "bg-emerald_glow text-midnight"
                                                : "bg-muted text-muted-foreground"
                                        }`}
                                >
                                    <Icon className="w-4 h-4" />
                                </div>
                                <span className={`text-[10px] font-grotesk ${isActive ? "text-emerald_glow" : "text-muted-foreground"}`}>
                                    {s.title}
                                </span>
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            {/* Form Content */}
            <div className="flex-1 px-6 pt-4">
                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <motion.div
                            key="step1"
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -30 }}
                            transition={{ duration: 0.3 }}
                            className="space-y-5"
                        >
                            <div className="space-y-2">
                                <Label>Full Name</Label>
                                <div className="flex gap-2">
                                    <Input
                                        placeholder="Enter your full name"
                                        value={formData.name}
                                        onChange={(e) => update("name", e.target.value)}
                                    />
                                    {speech.isSupported && (
                                        <VoiceMicButton
                                            isListening={speech.isListening}
                                            onClick={() => {
                                                if (speech.isListening) {
                                                    speech.stop();
                                                    if (speech.transcript) update("name", speech.transcript);
                                                } else {
                                                    speech.start();
                                                }
                                            }}
                                        />
                                    )}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label>Age</Label>
                                <Input
                                    type="number"
                                    placeholder="Enter your age"
                                    value={formData.age}
                                    onChange={(e) => update("age", e.target.value)}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label>Gender</Label>
                                <Select value={formData.gender} onValueChange={(v) => update("gender", v)}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select gender" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="male">Male</SelectItem>
                                        <SelectItem value="female">Female</SelectItem>
                                        <SelectItem value="other">Other</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div
                            key="step2"
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -30 }}
                            transition={{ duration: 0.3 }}
                            className="space-y-5"
                        >
                            <div className="space-y-2">
                                <Label>State</Label>
                                <Select value={formData.state} onValueChange={(v) => update("state", v)}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select your state" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {states.map((s) => (
                                            <SelectItem key={s} value={s}>{s}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label>Annual Family Income</Label>
                                <Select value={formData.income} onValueChange={(v) => update("income", v)}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select income range" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="below-1l">Below ₹1 Lakh</SelectItem>
                                        <SelectItem value="1l-2.5l">₹1 - ₹2.5 Lakh</SelectItem>
                                        <SelectItem value="2.5l-5l">₹2.5 - ₹5 Lakh</SelectItem>
                                        <SelectItem value="5l-10l">₹5 - ₹10 Lakh</SelectItem>
                                        <SelectItem value="above-10l">Above ₹10 Lakh</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label>Category</Label>
                                <Select value={formData.category} onValueChange={(v) => update("category", v)}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="general">General</SelectItem>
                                        <SelectItem value="obc">OBC</SelectItem>
                                        <SelectItem value="sc">SC</SelectItem>
                                        <SelectItem value="st">ST</SelectItem>
                                        <SelectItem value="ews">EWS</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div
                            key="step3"
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -30 }}
                            transition={{ duration: 0.3 }}
                            className="space-y-5"
                        >
                            <div className="space-y-2">
                                <Label>Occupation</Label>
                                <Select value={formData.occupation} onValueChange={(v) => update("occupation", v)}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select occupation" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="farmer">Farmer</SelectItem>
                                        <SelectItem value="student">Student</SelectItem>
                                        <SelectItem value="salaried">Salaried Employee</SelectItem>
                                        <SelectItem value="self-employed">Self Employed</SelectItem>
                                        <SelectItem value="business">Business Owner</SelectItem>
                                        <SelectItem value="unemployed">Unemployed</SelectItem>
                                        <SelectItem value="homemaker">Homemaker</SelectItem>
                                        <SelectItem value="retired">Retired</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label>Education Level</Label>
                                <Select value={formData.education} onValueChange={(v) => update("education", v)}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select education level" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="below-8th">Below 8th</SelectItem>
                                        <SelectItem value="8th-10th">8th - 10th</SelectItem>
                                        <SelectItem value="12th">12th Pass</SelectItem>
                                        <SelectItem value="graduate">Graduate</SelectItem>
                                        <SelectItem value="post-graduate">Post Graduate</SelectItem>
                                        <SelectItem value="professional">Professional Degree</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Bottom CTA */}
            <div className="px-6 pb-8 pt-4">
                <Button
                    variant="glow"
                    size="lg"
                    className="w-full font-outfit"
                    disabled={!canProceed()}
                    onClick={() => {
                        if (step < 3) setStep((s) => s + 1);
                        else handleSubmit();
                    }}
                >
                    {step < 3 ? (
                        <>
                            Next <ArrowRight className="w-5 h-5 ml-2" />
                        </>
                    ) : (
                        "Find My Schemes"
                    )}
                </Button>
            </div>
        </div>
    );
}
