"use client";

import { motion } from "motion/react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Home, User, FileBarChart } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
    { href: "/dashboard", icon: Home, label: "Discover" },
    { href: "/profile", icon: User, label: "Profile" },
    { href: "/report", icon: FileBarChart, label: "Report" },
];

export function CircularNav() {
    const pathname = usePathname();

    return (
        <nav className="fixed bottom-0 left-0 right-0 z-50 safe-bottom">
            <div className="mx-4 mb-4 rounded-2xl glass dark:glass border border-white/10 dark:border-white/5">
                <div className="flex items-center justify-around py-2 px-4">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        const Icon = item.icon;

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="relative flex flex-col items-center gap-1"
                            >
                                <motion.div
                                    className={cn(
                                        "flex items-center justify-center w-12 h-12 rounded-full transition-all duration-300",
                                        isActive
                                            ? "bg-emerald_glow/15 shadow-lg shadow-emerald_glow/20"
                                            : "hover:bg-muted"
                                    )}
                                    whileTap={{ scale: 0.9 }}
                                    animate={
                                        isActive
                                            ? { scale: 1.1 }
                                            : { scale: 1 }
                                    }
                                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                                >
                                    <Icon
                                        className={cn(
                                            "w-5 h-5 transition-colors duration-300",
                                            isActive ? "text-emerald_glow" : "text-muted-foreground"
                                        )}
                                        strokeWidth={isActive ? 2.5 : 2}
                                    />
                                </motion.div>
                                <span
                                    className={cn(
                                        "text-[10px] font-grotesk transition-colors duration-300",
                                        isActive ? "text-emerald_glow font-semibold" : "text-muted-foreground"
                                    )}
                                >
                                    {item.label}
                                </span>
                                {isActive && (
                                    <motion.div
                                        className="absolute -top-1 w-1 h-1 rounded-full bg-emerald_glow"
                                        layoutId="nav-dot"
                                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                                    />
                                )}
                            </Link>
                        );
                    })}
                </div>
            </div>
        </nav>
    );
}
