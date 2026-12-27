import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { onSplashDone } from "@/lib/splash";

/** Entrance animation of the first slide, synced with the splash screen. Calls onReady when autoplay may start. */
export function useHeroEntrance(rootRef: RefObject<HTMLElement | null>, onReady: () => void) {
    useEffect(() => {
        let stopWaiting = () => {};
        let autoplayTimer = 0;

        const ctx = gsap.context(() => {
            const q = (name: string) => `[data-hero="${name}"]`;
            const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });

            tl.fromTo(
                q("frame"),
                { autoAlpha: 0, y: 40, scale: 0.97 },
                { autoAlpha: 1, y: 0, scale: 1, duration: 1, clearProps: "transform" }
            )
                .fromTo(q("badge"), { autoAlpha: 0, y: -16 }, { autoAlpha: 1, y: 0, duration: 0.6 }, 0.25)
                .fromTo(
                    q("word"),
                    { autoAlpha: 0, y: 50, rotateX: -70, filter: "blur(8px)" },
                    { autoAlpha: 1, y: 0, rotateX: 0, filter: "blur(0px)", duration: 0.8, stagger: 0.08 },
                    "-=0.3"
                )
                .fromTo(
                    q("accent"),
                    { autoAlpha: 0, y: 40, scale: 0.92, filter: "blur(10px)" },
                    { autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)", duration: 0.9 },
                    "-=0.5"
                )
                .fromTo(q("text"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.7 }, "-=0.5")
                .fromTo(
                    `${q("buttons")} > *`,
                    { autoAlpha: 0, y: 20, scale: 0.95 },
                    { autoAlpha: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.1, clearProps: "transform" },
                    "-=0.4"
                )
                .fromTo(
                    q("tag"),
                    { autoAlpha: 0, y: 14, scale: 0.9 },
                    { autoAlpha: 1, y: 0, scale: 1, duration: 0.45, stagger: 0.04 },
                    "-=0.35"
                )
                .fromTo(
                    q("controls"),
                    { autoAlpha: 0, y: 16 },
                    { autoAlpha: 1, y: 0, duration: 0.6, clearProps: "transform" },
                    "-=0.3"
                )
                .fromTo(
                    q("card"),
                    { autoAlpha: 0, x: 80, rotateY: -18, scale: 0.94 },
                    { autoAlpha: 1, x: 0, rotateY: 0, scale: 1, duration: 1.1, clearProps: "transform" },
                    0.2
                );

            stopWaiting = onSplashDone(() => {
                tl.play();
                // Autoplay starts once the intro has had time to be read
                autoplayTimer = window.setTimeout(() => onReady(), 1200);
            });
        }, rootRef);

        return () => {
            stopWaiting();
            window.clearTimeout(autoplayTimer);
            ctx.revert();
        };
    }, [rootRef, onReady]);
}
