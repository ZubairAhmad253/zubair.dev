import { useEffect, type RefObject } from "react";
import gsap from "gsap";

/** Layers marked data-depth follow the cursor at different strengths (mouse only) */
export function useCursorParallax(frameRef: RefObject<HTMLElement | null>) {
    useEffect(() => {
        const frame = frameRef.current;
        if (!frame) return;
        if (!window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;

        const layers = [...frame.querySelectorAll<HTMLElement>("[data-depth]")].map((layer) => ({
            depth: Number(layer.dataset.depth) || 0,
            x: gsap.quickTo(layer, "x", { duration: 0.8, ease: "power3.out" }),
            y: gsap.quickTo(layer, "y", { duration: 0.8, ease: "power3.out" }),
        }));

        const onMove = (event: globalThis.PointerEvent) => {
            const rect = frame.getBoundingClientRect();
            const nx = (event.clientX - rect.left) / rect.width - 0.5;
            const ny = (event.clientY - rect.top) / rect.height - 0.5;
            layers.forEach((layer) => {
                layer.x(nx * layer.depth);
                layer.y(ny * layer.depth);
            });
        };

        const onLeave = () =>
            layers.forEach((layer) => {
                layer.x(0);
                layer.y(0);
            });

        frame.addEventListener("pointermove", onMove);
        frame.addEventListener("pointerleave", onLeave);

        return () => {
            frame.removeEventListener("pointermove", onMove);
            frame.removeEventListener("pointerleave", onLeave);
        };
    }, [frameRef]);
}
