/** Pauses CSS animations (rainbow gradients etc.) in sections that are off screen. Returns a cleanup function. */
export function pauseOffscreenSections() {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                entry.target.toggleAttribute("data-offscreen", !entry.isIntersecting);
            });
        },
        { rootMargin: "200px 0px" }
    );
    document.querySelectorAll("main section").forEach((section) => observer.observe(section));

    return () => observer.disconnect();
}
