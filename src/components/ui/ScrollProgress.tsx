"use client";

import { useScroll, useSpring } from "framer-motion";
import * as m from "framer-motion/m";

export default function ScrollProgress() {
    const { scrollYProgress } = useScroll();

    const scaleX = useSpring(scrollYProgress, {
        stiffness: 130,
        damping: 28,
        restDelta: 0.001,
    });

    return (
        <m.div
            aria-hidden="true"
            style={{ scaleX }}
            className="fixed left-0 top-0 z-[90] h-1 w-full origin-left rainbow-bg shadow-[var(--shadow-glow)] print:hidden"
        />
    );
}