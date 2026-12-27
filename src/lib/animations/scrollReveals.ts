import gsap from "gsap";

/** One-time animations when elements scroll into view. Call inside a gsap.context. */
export function createScrollReveals() {
    // Fade up + un-blur
    gsap.utils.toArray<HTMLElement>("[data-gsap-reveal]").forEach((item) => {
        gsap.fromTo(
            item,
            { opacity: 0, y: 44, filter: "blur(10px)" },
            {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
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
            { opacity: 0, y: 38, scale: 0.96, filter: "blur(10px)" },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                filter: "blur(0px)",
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
