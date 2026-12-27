import gsap from "gsap";

// Many cards also have a CSS transition for hover. While GSAP animates them that transition would restart
// on every frame, so it is off during the reveal and everything inline is removed at the end.
const duringReveal = { transition: "none" };
const afterReveal = { clearProps: "opacity,transform,scale,transition" };

/** One-time animations when elements scroll into view. Call inside a gsap.context. */
export function createScrollReveals() {
    // Fade up
    gsap.utils.toArray<HTMLElement>("[data-gsap-reveal]").forEach((item) => {
        gsap.fromTo(
            item,
            { ...duringReveal, opacity: 0, y: 44 },
            {
                opacity: 1,
                y: 0,
                ...afterReveal,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: { trigger: item, start: "top 86%", once: true },
            }
        );
    });

    // Staggered groups of cards
    gsap.utils.toArray<HTMLElement>("[data-gsap-stagger]").forEach((group) => {
        const items = group.querySelectorAll("[data-gsap-item]");

        gsap.fromTo(
            items,
            { ...duringReveal, opacity: 0, y: 38, scale: 0.96 },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                ...afterReveal,
                duration: 0.9,
                stagger: 0.08,
                ease: "power3.out",
                scrollTrigger: { trigger: group, start: "top 86%", once: true },
            }
        );
    });

    // Images wipe in from the bottom
    gsap.utils.toArray<HTMLElement>("[data-gsap-clip]").forEach((item) => {
        gsap.fromTo(
            item,
            { clipPath: "inset(100% 0% 0% 0% round 2rem)" },
            {
                clipPath: "inset(0% 0% 0% 0% round 2rem)",
                duration: 1.2,
                ease: "power4.inOut",
                clearProps: "clipPath",
                scrollTrigger: { trigger: item, start: "top 88%", once: true },
            }
        );
    });

    // Numbers count up (keeps any suffix, e.g. "3+")
    gsap.utils.toArray<HTMLElement>("[data-gsap-count]").forEach((item) => {
        const match = item.textContent?.match(/^(\d+)(.*)$/);
        if (!match) return;

        const target = Number(match[1]);
        const suffix = match[2];
        const counter = { value: 0 };

        gsap.to(counter, {
            value: target,
            duration: 1.6,
            ease: "power2.out",
            onUpdate: () => {
                item.textContent = `${Math.round(counter.value)}${suffix}`;
            },
            scrollTrigger: { trigger: item, start: "top 90%", once: true },
        });
    });
}
