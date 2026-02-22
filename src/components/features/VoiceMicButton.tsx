"use client";

import { motion } from "motion/react";
import { Mic, MicOff } from "lucide-react";
import { cn } from "@/lib/utils";

interface VoiceMicButtonProps {
    isListening: boolean;
    onClick: () => void;
    className?: string;
}

export function VoiceMicButton({ isListening, onClick, className }: VoiceMicButtonProps) {
    return (
        <motion.button
            type="button"
            onClick={onClick}
            className={cn(
                "relative flex items-center justify-center w-11 h-11 rounded-full transition-all duration-300",
                isListening
                    ? "bg-emerald_glow text-midnight shadow-lg shadow-emerald_glow/30"
                    : "bg-muted text-muted-foreground hover:bg-muted/80",
                className
            )}
            whileTap={{ scale: 0.9 }}
            animate={isListening ? { scale: [1, 1.1, 1] } : {}}
            transition={
                isListening
                    ? { repeat: Infinity, duration: 1.5 }
                    : { type: "spring", stiffness: 400, damping: 17 }
            }
        >
            {isListening ? (
                <Mic className="w-5 h-5" />
            ) : (
                <MicOff className="w-5 h-5" />
            )}
            {isListening && (
                <motion.div
                    className="absolute inset-0 rounded-full border-2 border-emerald_glow"
                    initial={{ scale: 1, opacity: 0.6 }}
                    animate={{ scale: 1.6, opacity: 0 }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                />
            )}
        </motion.button>
    );
}
