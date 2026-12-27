"use client";

import { useEffect, useRef } from "react";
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
 *
 * Uses the Web Animations API: the browser moves the strip on the graphics card, so it stays smooth
 * while the page is busy and keeps moving when the system's "reduce motion" setting is on.
 */
export default function Marquee({ children, duration = 28, className, trackClassName }: MarqueeProps) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const animations = [...(ref.current?.children ?? [])].map((track) =>
            track.animate(
                { transform: ["translate3d(0, 0, 0)", "translate3d(-100%, 0, 0)"] },
                { duration: duration * 1000, iterations: Infinity }
            )
        );
        return () => animations.forEach((animation) => animation.cancel());
    }, [duration]);

    return (
        <div
            ref={ref}
            data-marquee
            className={cn(
                "flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]",
                className
            )}
        >
            {[0, 1].map((copy) => (
                <div
                    key={copy}
                    aria-hidden={copy === 1}
                    className={cn("flex min-w-full shrink-0 justify-around gap-5 pr-5", trackClassName)}
                >
                    {children}
                </div>
            ))}
        </div>
    );
}
