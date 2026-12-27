"use client";

import { ReactNode, useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { pauseOffscreenSections } from "@/lib/animations/pauseOffscreen";
import { initMagneticAndTilt, initSpotlight } from "@/lib/animations/pointerEffects";
import { createScrollParallax } from "@/lib/animations/scrollParallax";
import { createScrollReveals } from "@/lib/animations/scrollReveals";

gsap.registerPlugin(ScrollTrigger);

// Runs the data-* animations used across the site (each group lives in src/lib/animations)
export default function GSAPProvider({ children }: { children: ReactNode }) {
    const pathname = usePathname();

    // Scroll animations — re-created for every page so client-side navigation animates too
    useEffect(() => {
        const ctx = gsap.context(createScrollReveals);

        // Parallax is desktop only: on phones it costs a lot of main-thread time for little visual gain
        const mm = gsap.matchMedia();
        mm.add(
            "(prefers-reduced-motion: no-preference) and (min-width: 1024px) and (pointer: fine)",
            createScrollParallax
        );

        const resumeOffscreen = pauseOffscreenSections();

        // Fonts and images can shift layout after load — recalculate trigger positions
        const refresh = () => ScrollTrigger.refresh();
        window.addEventListener("load", refresh);
        const timer = window.setTimeout(refresh, 1200);

        return () => {
            window.removeEventListener("load", refresh);
            window.clearTimeout(timer);
            resumeOffscreen();
            mm.revert();
            ctx.revert();
        };
    }, [pathname]);

    // Cursor effects use one listener on the document, so they work on every page
    useEffect(() => initSpotlight(), []);
    useEffect(() => initMagneticAndTilt(), []);

    return <>{children}</>;
}
