"use client";

import { useEffect, useRef } from "react";

const SIZE = 640;
const FOLLOW_MS = 160; // higher = the glow trails further behind the cursor

/** Soft light that follows the mouse. Only on devices with a mouse. */
export default function CursorGlow() {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const glow = ref.current;
        if (!glow || !window.matchMedia("(pointer: fine)").matches) return;

        const target = { x: 0, y: 0 };
        let position: { x: number; y: number } | null = null;
        let frame = 0;
        let last = 0;

        const follow = (now: number) => {
            if (!position) return;
            const step = 1 - Math.exp(-(now - last) / FOLLOW_MS);
            last = now;
            position.x += (target.x - position.x) * step;
            position.y += (target.y - position.y) * step;
            glow.style.transform = `translate3d(${position.x}px, ${position.y}px, 0)`;

            // Stop once it has caught up
            const moving = Math.abs(target.x - position.x) + Math.abs(target.y - position.y) > 0.5;
            frame = moving ? requestAnimationFrame(follow) : 0;
        };

        const onMove = (event: MouseEvent) => {
            target.x = event.clientX - SIZE / 2;
            target.y = event.clientY - SIZE / 2;
            position ??= { ...target };
            glow.style.opacity = "0.42";

            if (!frame) {
                last = performance.now();
                frame = requestAnimationFrame(follow);
            }
        };

        const onLeave = () => {
            glow.style.opacity = "0";
        };

        window.addEventListener("mousemove", onMove, { passive: true });
        document.documentElement.addEventListener("mouseleave", onLeave);

        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("mousemove", onMove);
            document.documentElement.removeEventListener("mouseleave", onLeave);
        };
    }, []);

    // Layered radial gradients look like a blurred glow, but without
    // repainting a 120px CSS blur filter on every mouse move
    return (
        <div
            ref={ref}
            aria-hidden="true"
            style={{
                width: SIZE,
                height: SIZE,
                opacity: 0,
                background:
                    "radial-gradient(circle at 38% 50%, rgba(34, 211, 238, 0.3), transparent 45%), radial-gradient(circle at 50% 50%, rgba(217, 70, 239, 0.25), transparent 50%), radial-gradient(circle at 62% 50%, rgba(251, 146, 60, 0.25), transparent 45%)",
            }}
            className="pointer-events-none fixed left-0 top-0 z-0 hidden rounded-full transition-opacity duration-500 lg:block print:hidden"
        />
    );
}
