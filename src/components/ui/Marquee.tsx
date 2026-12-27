"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type MarqueeProps = {
    /** One full set of items; it is rendered twice so the loop never shows a gap */
    children: React.ReactNode;
    /** Seconds for one full loop */
    duration?: number;
    className?: string;
    /** Spacing of the items: the gap and the matching right padding, e.g. "gap-4 pr-4" */
    trackClassName?: string;
};

/**
 * Endless horizontally moving strip with faded edges. Each copy carries its own trailing gap and
 * moves by exactly its own width, so the loop has no visible jump.
 */
export default function Marquee({ children, duration = 28, className, trackClassName }: MarqueeProps) {
    return (
        <div
            data-marquee
            className={cn(
                "flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]",
                className
            )}
        >
            {[0, 1].map((copy) => (
                <motion.div
                    key={copy}
                    aria-hidden={copy === 1}
                    animate={{ x: ["0%", "-100%"] }}
                    transition={{ duration, repeat: Infinity, ease: "linear" }}
                    className={cn("flex min-w-full shrink-0 justify-around gap-5 pr-5", trackClassName)}
                >
                    {children}
                </motion.div>
            ))}
        </div>
    );
}
