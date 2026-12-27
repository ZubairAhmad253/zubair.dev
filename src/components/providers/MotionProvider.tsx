"use client";

import { ReactNode } from "react";
import { domAnimation, LazyMotion } from "framer-motion";

// Loads only the animation features the site uses. Components must use `m.div` from
// "framer-motion/m" instead of `motion.div` (strict mode reports it otherwise).
export default function MotionProvider({ children }: { children: ReactNode }) {
    return (
        <LazyMotion features={domAnimation} strict>
            {children}
        </LazyMotion>
    );
}
