"use client";

import { useEffect, useRef } from "react";
import { onScrollProgress } from "@/lib/scrollProgress";

/** Rainbow line at the top of the page that grows while scrolling */
export default function ScrollProgress() {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(
        () =>
            onScrollProgress((progress) => {
                if (ref.current) ref.current.style.transform = `scaleX(${progress})`;
            }),
        []
    );

    return (
        <div
            ref={ref}
            aria-hidden="true"
            style={{ transform: "scaleX(0)" }}
            className="rainbow-bg fixed left-0 top-0 z-[90] h-1 w-full origin-left shadow-[var(--shadow-glow)] will-change-transform print:hidden"
        />
    );
}
