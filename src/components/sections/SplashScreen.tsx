"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { hasSplashPlayed, markSplashDone, splashSeen } from "@/lib/splash";

const NAME = "Zubair Ahmad";
const LOAD_MS = 1300; // counter 0 → 100
const HOLD_MS = 150; // pause at 100% before the curtains open
const EXIT_MS = 850; // curtain animation (same time as .splash-curtain in globals.css)

export default function SplashScreen() {
    const [show, setShow] = useState(() => !hasSplashPlayed());
    const [exiting, setExiting] = useState(false);
    const exitStarted = useRef(false);
    // The loader updates the DOM directly so the splash doesn't re-render every frame
    const percentRef = useRef<HTMLSpanElement>(null);
    const barRef = useRef<HTMLDivElement>(null);

    const setProgress = (value: number) => {
        if (percentRef.current) percentRef.current.textContent = `${value}%`;
        if (barRef.current) barRef.current.style.width = `${value}%`;
    };

    const startExit = useCallback(() => {
        if (exitStarted.current) return;
        exitStarted.current = true;

        setExiting(true);
        setProgress(100);

        // Let the hero start animating while the curtains are opening
        window.setTimeout(markSplashDone, 250);
        window.setTimeout(() => setShow(false), EXIT_MS);
    }, []);

    // Loading counter
    useEffect(() => {
        if (!show) return;

        let frame = 0;

        // Already seen in this tab (hidden by CSS): go straight to the hero
        if (splashSeen()) {
            frame = requestAnimationFrame(() => {
                markSplashDone();
                setShow(false);
            });
            return () => cancelAnimationFrame(frame);
        }

        const start = performance.now();

        const tick = (now: number) => {
            const t = Math.min((now - start) / LOAD_MS, 1);
            const eased = 1 - Math.pow(1 - t, 3);
            setProgress(Math.round(eased * 100));

            if (t < 1) {
                frame = requestAnimationFrame(tick);
            } else {
                window.setTimeout(startExit, HOLD_MS);
            }
        };

        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [show, startExit]);

    // Keep the page still while the splash is on screen
    useEffect(() => {
        if (!show) return;

        const root = document.documentElement;
        const previous = root.style.overflow;
        root.style.overflow = "hidden";

        return () => {
            root.style.overflow = previous;
        };
    }, [show]);

    if (!show) return null;

    // The animations are the .splash-* rules in globals.css; data-exiting starts the closing ones
    return (
        <div
            role="presentation"
            data-splash
            data-exiting={exiting || undefined}
            onClick={startExit}
            className="fixed inset-0 z-[9999] cursor-pointer overflow-hidden"
        >
            {/* Curtains */}
            <div className="splash-curtain [--to:-100%] absolute inset-x-0 top-0 h-1/2 overflow-hidden bg-[var(--background)]">
                <div className="site-background !absolute h-[200%]" />
            </div>

            <div className="splash-curtain [--to:100%] absolute inset-x-0 bottom-0 h-1/2 overflow-hidden bg-[var(--background)]">
                <div className="site-background !absolute -top-full h-[200%]" />
            </div>

            {/* Rainbow seam that flashes as the curtains split */}
            <div className="splash-seam rainbow-bg absolute left-0 top-1/2 h-[2px] w-full -translate-y-1/2 shadow-[var(--shadow-glow)]" />

            {/* Content */}
            <div className="splash-content relative flex h-full flex-col items-center justify-center px-6 text-center">
                {/* Glow behind the logo */}
                <div className="splash-glow rainbow-bg pointer-events-none absolute h-56 w-56 rounded-full blur-[90px]" />

                {/* Morphing logo */}
                <div className="splash-logo rainbow-bg relative grid h-24 w-24 place-items-center shadow-[var(--shadow-glow)]">
                    <span className="splash-letter [--y:14px] [--s:0.6] [--d:0.35s] font-heading text-5xl font-black text-white">
                        Z
                    </span>

                    {/* Orbiting ring */}
                    <span className="splash-ring absolute -inset-3 rounded-[34%] border border-dashed border-[var(--border-strong)]" />
                </div>

                {/* Name, letter by letter */}
                {/* Not a heading: the hero has the page's h1 */}
                <p
                    role="img"
                    aria-label={NAME}
                    className="relative mt-9 flex h-12 items-center font-display text-[1.7rem] leading-none text-[var(--text)] sm:h-14 sm:text-4xl"
                >
                    {NAME.split("").map((char, index) => (
                        <span
                            key={`${char}-${index}`}
                            aria-hidden="true"
                            style={{ "--d": `${0.45 + index * 0.04}s` } as React.CSSProperties}
                            className="splash-letter inline-block [--r:-90deg] [--y:28px]"
                        >
                            {char === " " ? " " : char}
                        </span>
                    ))}
                </p>

                <p className="splash-role relative mt-4 h-4 font-code text-xs uppercase leading-4 text-[var(--muted)]">
                    <span className="rainbow-text font-bold">Full Stack Developer</span>
                </p>

                {/* Loader */}
                <div className="splash-fade [--y:12px] [--d:1s] relative mt-10 w-64 sm:w-72">
                    <div className="mb-3 flex h-4 items-center justify-between font-code text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">
                        <span>Loading portfolio</span>
                        <span ref={percentRef} className="tabular-nums text-[var(--text)]">
                            0%
                        </span>
                    </div>

                    <div className="h-1.5 overflow-hidden rounded-full bg-[var(--surface-soft)]">
                        <div ref={barRef} className="rainbow-bg h-full rounded-full" style={{ width: "0%" }} />
                    </div>
                </div>

                <p className="splash-fade [--d:1.3s] [--y:0px] relative mt-6 h-4 text-xs leading-4 text-[var(--muted)]">
                    Tap anywhere to skip
                </p>
            </div>
        </div>
    );
}
