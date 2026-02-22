"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

export interface UserProfile {
    name: string;
    age: string;
    gender: string;
    state: string;
    income: string;
    occupation: string;
    category: string;
    education: string;
}

interface AppState {
    language: "en" | "hi";
    setLanguage: (lang: "en" | "hi") => void;
    onboardingComplete: boolean;
    setOnboardingComplete: (v: boolean) => void;
    profile: UserProfile;
    setProfile: (p: UserProfile) => void;
    isDark: boolean;
    toggleTheme: () => void;
}

const defaultProfile: UserProfile = {
    name: "",
    age: "",
    gender: "",
    state: "",
    income: "",
    occupation: "",
    category: "",
    education: "",
};

const AppContext = createContext<AppState | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
    const [language, setLanguage] = useState<"en" | "hi">("en");
    const [onboardingComplete, setOnboardingComplete] = useState(false);
    const [profile, setProfile] = useState<UserProfile>(defaultProfile);
    const [isDark, setIsDark] = useState(true);

    const toggleTheme = () => {
        setIsDark((prev) => {
            const next = !prev;
            if (next) {
                document.documentElement.classList.add("dark");
            } else {
                document.documentElement.classList.remove("dark");
            }
            return next;
        });
    };

    return (
        <AppContext.Provider
            value={{
                language,
                setLanguage,
                onboardingComplete,
                setOnboardingComplete,
                profile,
                setProfile,
                isDark,
                toggleTheme,
            }}
        >
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    const ctx = useContext(AppContext);
    if (!ctx) throw new Error("useApp must be used within AppProvider");
    return ctx;
}
