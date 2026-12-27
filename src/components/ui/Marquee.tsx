"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type MarqueeProps = {
    /** One full set of items; it is rendered twice so the loop never shows a gap */
    children: React.ReactNode;
    /** Seconds for one full loop */
    duration?: number;
    className?: string;
};

/** Endless horizontally moving strip */
export default function Marquee({ children, duration = 28, className }: MarqueeProps) {
    return (
        <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration, repeat: Infinity, ease: "linear" }}
            className={cn("flex min-w-max", className)}
        >
            {children}
            {children}
        </motion.div>
    );
}
