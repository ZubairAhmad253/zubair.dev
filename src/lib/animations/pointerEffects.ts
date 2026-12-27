import gsap from "gsap";

/** Cursor spotlight on [data-spotlight] cards — one listener for the whole page. Returns a cleanup function. */
export function initSpotlight() {
    const onMove = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") return;

        const card = (event.target as Element | null)?.closest<HTMLElement>("[data-spotlight]");
        if (!card) return;

        const rect = card.getBoundingClientRect();
        card.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
        card.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
}

/** [data-magnetic] buttons lean toward the cursor and [data-tilt] cards tilt in 3D. Returns a cleanup function. */
export function initMagneticAndTilt() {
    if (!window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;

    let current: HTMLElement | null = null;
    let tilted: HTMLElement | null = null;

    const release = () => {
        if (current) {
            gsap.to(current, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.4)" });
            current = null;
        }
        if (tilted) {
            gsap.to(tilted, { rotateX: 0, rotateY: 0, duration: 0.6, ease: "power3.out" });
            tilted = null;
        }
    };

    const onMove = (event: PointerEvent) => {
        const el = event.target as Element | null;
        const target = el?.closest<HTMLElement>("[data-magnetic]") ?? null;
        const card = el?.closest<HTMLElement>("[data-tilt]") ?? null;

        if (target !== current || card !== tilted) release();

        // Magnetic: pull toward the cursor
        if (target) {
            current = target;
            const rect = target.getBoundingClientRect();
            const x = (event.clientX - (rect.left + rect.width / 2)) * 0.3;
            const y = (event.clientY - (rect.top + rect.height / 2)) * 0.4;
            gsap.to(target, { x, y, duration: 0.4, ease: "power3.out" });
        }

        // Tilt: the card leans in 3D toward the cursor
        if (card) {
            tilted = card;
            const rect = card.getBoundingClientRect();
            const px = (event.clientX - rect.left) / rect.width - 0.5;
            const py = (event.clientY - rect.top) / rect.height - 0.5;
            gsap.to(card, {
                rotateY: px * 10,
                rotateX: -py * 10,
                transformPerspective: 900,
                duration: 0.5,
                ease: "power3.out",
            });
        }
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", release);

    return () => {
        document.removeEventListener("pointermove", onMove);
        document.documentElement.removeEventListener("pointerleave", release);
    };
}
