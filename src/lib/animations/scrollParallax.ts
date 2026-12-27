import gsap from "gsap";

/** Movement tied directly to the scroll position (Lenis already smooths it). Call inside a gsap.matchMedia. */
export function createScrollParallax() {
    // Elements drift at their own speed: data-parallax="-0.3" moves up faster than the page
    gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((item) => {
        const speed = Number(item.dataset.parallax) || 0;

        if (item.hasAttribute("data-parallax-fixed")) {
            // Fixed background layers: move over the whole page height
            gsap.to(item, {
                y: () => speed * (document.documentElement.scrollHeight - window.innerHeight) * 0.6,
                ease: "none",
                scrollTrigger: {
                    trigger: document.documentElement,
                    start: "top top",
                    end: "bottom bottom",
                    scrub: true,
                    invalidateOnRefresh: true,
                },
            });
            return;
        }

        gsap.fromTo(
            item,
            { y: () => -speed * 160 },
            {
                y: () => speed * 160,
                ease: "none",
                scrollTrigger: {
                    trigger: item,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true,
                    invalidateOnRefresh: true,
                },
            }
        );
    });

    // Images move inside their frame while the frame scrolls past — a window-like depth
    gsap.utils.toArray<HTMLElement>("[data-parallax-img]").forEach((item) => {
        gsap.fromTo(
            item,
            { yPercent: -14, scale: 1.32 },
            {
                yPercent: 14,
                scale: 1.32,
                ease: "none",
                scrollTrigger: {
                    trigger: item.parentElement ?? item,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true,
                },
            }
        );
    });

    // Giant outlined words behind section titles slide sideways
    gsap.utils.toArray<HTMLElement>("[data-watermark]").forEach((item, index) => {
        const direction = index % 2 === 0 ? 1 : -1;
        // Centering stays on the CSS translate property; GSAP only adds the drift
        gsap.fromTo(
            item,
            { xPercent: 18 * direction },
            {
                xPercent: -18 * direction,
                ease: "none",
                scrollTrigger: {
                    trigger: item.parentElement ?? item,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true,
                },
            }
        );
    });

    // Hero: the slider sinks back, shrinks and fades as you scroll away from it
    gsap.utils.toArray<HTMLElement>("[data-scroll-out]").forEach((item) => {
        gsap.to(item, {
            y: 180,
            scale: 0.9,
            autoAlpha: 0.2,
            ease: "none",
            scrollTrigger: {
                trigger: item,
                start: "top top+=120",
                end: "bottom top",
                scrub: true,
            },
        });
    });
}
