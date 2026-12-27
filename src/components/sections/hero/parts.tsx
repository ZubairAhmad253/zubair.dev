import StatusDot from "@/components/ui/StatusDot";
import { cn } from "@/lib/utils";

// Small pieces and text styles shared by the three hero slides.
// `hero` marks elements of the first slide that useHeroEntrance animates.

export const titleClass =
    "font-display text-[1.3rem] text-[var(--text)] sm:text-2xl lg:text-[1.55rem] xl:text-[1.7rem]";
export const textClass = "mx-auto mt-4 max-w-xl text-[0.95rem] leading-7 text-[var(--muted)] lg:mx-0";
export const buttonsClass =
    "mt-6 flex flex-row flex-wrap items-center justify-center gap-3 lg:justify-start [&_a]:min-w-0 [&_a]:px-5 max-sm:[&_a]:min-h-11 max-sm:[&_a]:text-[13px]";
export const tagsClass = "mt-5 hidden flex-wrap items-center justify-center gap-2 sm:flex sm:gap-3 lg:justify-start";

// Slide 1 slides in, slide 2 zooms out of a blur, slide 3 rises in 3D (see globals.css)
const slideEffects = ["hero-slide--slide", "hero-slide--zoom", "hero-slide--rise"];

type SlideProps = { index: number; total: number; label: string; active: boolean; children: React.ReactNode };

/** All slides share one grid cell; hidden ones can't be focused or clicked */
export function Slide({ index, total, label, active, children }: SlideProps) {
    return (
        <div
            className={cn(
                "hero-slide col-start-1 row-start-1 grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12",
                slideEffects[index % slideEffects.length],
                !active && "pointer-events-none"
            )}
            data-active={active}
            aria-hidden={!active}
            inert={!active}
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${total}: ${label}`}
        >
            {children}
        </div>
    );
}

export function Tag({ children, hero }: { children: React.ReactNode; hero?: boolean }) {
    return (
        <span
            data-hero={hero ? "tag" : undefined}
            className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-code text-[11px] text-[var(--muted)] shadow-[var(--shadow-soft)] sm:px-4 sm:py-2 sm:text-xs"
        >
            {children}
        </span>
    );
}

export function Badge({ children, live, hero }: { children: React.ReactNode; live?: boolean; hero?: boolean }) {
    return (
        <div
            data-hero={hero ? "badge" : undefined}
            className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-semibold text-[var(--muted)] shadow-[var(--shadow-soft)] lg:mx-0"
        >
            {live ? <StatusDot /> : <span className="rainbow-bg h-2 w-2 rounded-full" />}
            {children}
        </div>
    );
}
