type Listener = (progress: number, y: number) => void;

/**
 * Calls the listener with the page's scroll progress (0–1) on every scroll. The page height is measured
 * only when it changes: reading it on each scroll event forces the browser to redo the layout.
 */
export function onScrollProgress(listener: Listener) {
    let max = 0;

    const update = () => listener(max > 0 ? Math.min(window.scrollY / max, 1) : 0, window.scrollY);
    const measure = () => {
        max = document.documentElement.scrollHeight - window.innerHeight;
        update();
    };

    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", update, { passive: true });

    return () => {
        observer.disconnect();
        window.removeEventListener("resize", measure);
        window.removeEventListener("scroll", update);
    };
}
