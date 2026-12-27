"use client";

import { useCallback, useRef, useState, type PointerEvent } from "react";
import { BriefcaseBusiness, ChevronLeft, ChevronRight, FolderOpen, UserRound } from "lucide-react";
import ExperienceSlide from "@/components/sections/hero/ExperienceSlide";
import IntroSlide from "@/components/sections/hero/IntroSlide";
import ProjectsSlide from "@/components/sections/hero/ProjectsSlide";
import { Slide } from "@/components/sections/hero/parts";
import { useCursorParallax } from "@/components/sections/hero/useCursorParallax";
import { useHeroEntrance } from "@/components/sections/hero/useHeroEntrance";
import Container from "@/components/ui/Container";
import SocialLinks from "@/components/ui/SocialLinks";
import { cn, twoDigits } from "@/lib/utils";

const SLIDE_MS = 7000;

const slides = [
    { key: "intro", label: "About me", icon: UserRound, Content: IntroSlide },
    { key: "experience", label: "Experience", icon: BriefcaseBusiness, Content: ExperienceSlide },
    { key: "projects", label: "Projects", icon: FolderOpen, Content: ProjectsSlide },
] as const;

export default function Hero() {
    const heroRef = useRef<HTMLDivElement>(null);
    const frameRef = useRef<HTMLDivElement>(null);
    const pointerStart = useRef<number | null>(null);

    const [active, setActive] = useState(0);
    const [started, setStarted] = useState(false);
    const [hovered, setHovered] = useState(false);
    const [focused, setFocused] = useState(false);

    const paused = !started || hovered || focused;

    const startAutoplay = useCallback(() => setStarted(true), []);

    const goTo = useCallback((index: number) => {
        setActive((index + slides.length) % slides.length);
    }, []);

    const next = useCallback(() => goTo(active + 1), [active, goTo]);
    const prev = useCallback(() => goTo(active - 1), [active, goTo]);

    useHeroEntrance(heroRef, startAutoplay);
    useCursorParallax(frameRef);

    // Swipe on touch screens
    const onPointerDown = (event: PointerEvent) => {
        if (event.pointerType === "mouse") return;
        pointerStart.current = event.clientX;
    };

    const onPointerUp = (event: PointerEvent) => {
        if (pointerStart.current === null) return;
        const delta = event.clientX - pointerStart.current;
        pointerStart.current = null;

        if (Math.abs(delta) > 50) {
            if (delta < 0) next();
            else prev();
        }
    };

    return (
        <section id="home" ref={heroRef} className="relative overflow-hidden pb-6 pt-8 sm:pt-10 lg:pt-8">
            <Container>
                <div
                    role="region"
                    data-scroll-out
                    aria-roledescription="carousel"
                    aria-label="Introduction"
                    onMouseEnter={() => setHovered(true)}
                    onMouseLeave={() => setHovered(false)}
                    onFocus={(event) => setFocused(event.target.matches(":focus-visible"))}
                    onBlur={() => setFocused(false)}
                    onKeyDown={(event) => {
                        if (event.key === "ArrowRight") next();
                        if (event.key === "ArrowLeft") prev();
                    }}
                    className="flex flex-col"
                >
                    <div
                        data-hero="frame"
                        ref={frameRef}
                        className="rainbow-border rounded-[2.5rem] shadow-[var(--shadow-glow)]"
                    >
                        <div className="relative overflow-hidden rounded-[2.45rem] bg-[var(--surface)]/85 backdrop-blur-xl">
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-cyan-400/5 via-fuchsia-500/5 to-orange-400/5" />

                            {/* Floating light orbs — drift on their own and move against the cursor */}
                            <span
                                data-depth="-60"
                                aria-hidden="true"
                                className="pointer-events-none absolute -left-24 top-1/3"
                            >
                                <span className="hero-orb block h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.18),transparent_65%)]" />
                            </span>
                            <span
                                data-depth="-90"
                                aria-hidden="true"
                                className="pointer-events-none absolute -right-20 -top-16"
                            >
                                <span className="hero-orb block h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(217,70,239,0.16),transparent_65%)] [animation-delay:-4s]" />
                            </span>
                            <span
                                data-depth="-40"
                                aria-hidden="true"
                                className="pointer-events-none absolute -bottom-24 left-1/2"
                            >
                                <span className="hero-orb block h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(251,146,60,0.14),transparent_65%)] [animation-delay:-8s]" />
                            </span>

                            {/* Top bar: slide counter + arrows */}
                            <div className="relative flex items-center justify-between gap-4 border-b border-[var(--border)] px-5 py-3.5 sm:px-8">
                                <div className="flex min-w-0 items-center gap-3">
                                    <span className="font-code text-sm font-bold tabular-nums text-[var(--text)]">
                                        {twoDigits(active + 1)}
                                        <span className="font-normal text-[var(--muted)]">
                                            {" "}
                                            / {twoDigits(slides.length)}
                                        </span>
                                    </span>
                                    <span className="h-4 w-px bg-[var(--border-strong)]" />
                                    <span className="truncate font-code text-[11px] uppercase tracking-[0.25em] text-[var(--muted)]">
                                        {slides[active].label}
                                    </span>
                                </div>

                                <div className="flex shrink-0 items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={prev}
                                        aria-label="Previous slide"
                                        className="grid h-10 w-10 place-items-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] shadow-[var(--shadow-soft)] transition hover:shadow-[var(--shadow-glow)] active:scale-95"
                                    >
                                        <ChevronLeft className="h-5 w-5" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={next}
                                        aria-label="Next slide"
                                        className="grid h-10 w-10 place-items-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] shadow-[var(--shadow-soft)] transition hover:shadow-[var(--shadow-glow)] active:scale-95"
                                    >
                                        <ChevronRight className="h-5 w-5" />
                                    </button>
                                </div>
                            </div>

                            <div
                                className="relative grid touch-pan-y px-5 py-6 sm:px-8 sm:py-7 lg:px-12 lg:py-7"
                                onPointerDown={onPointerDown}
                                onPointerUp={onPointerUp}
                                onPointerCancel={() => (pointerStart.current = null)}
                            >
                                {slides.map(({ key, label, Content }, index) => (
                                    <Slide
                                        key={key}
                                        index={index}
                                        total={slides.length}
                                        label={label}
                                        active={index === active}
                                    >
                                        <Content />
                                    </Slide>
                                ))}
                            </div>

                            {/* Progress line — reaching the end moves to the next slide */}
                            <div className="absolute inset-x-0 bottom-0 h-1 bg-[var(--border)]">
                                <span
                                    key={active}
                                    onAnimationEnd={next}
                                    className="rainbow-bg block h-full origin-left"
                                    style={{
                                        animation: `heroProgress ${SLIDE_MS}ms linear forwards`,
                                        animationPlayState: paused ? "paused" : "running",
                                    }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* ---------- Slide tabs + socials ---------- */}
                    <div
                        data-hero="controls"
                        className="mt-6 flex flex-col items-center justify-between gap-5 lg:flex-row"
                    >
                        <div className="flex items-center gap-3">
                            <div className="flex items-center gap-2">
                                {slides.map((slide, index) => {
                                    const Icon = slide.icon;
                                    const current = index === active;

                                    return (
                                        <button
                                            key={slide.key}
                                            type="button"
                                            onClick={() => goTo(index)}
                                            aria-label={`Show slide: ${slide.label}`}
                                            aria-current={current}
                                            className={cn(
                                                "relative flex h-11 items-center gap-2 overflow-hidden rounded-full border px-3 text-xs font-semibold transition-all duration-300",
                                                current
                                                    ? "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)] shadow-[var(--shadow-soft)] sm:px-4"
                                                    : "border-[var(--border)] bg-[var(--surface-soft)] text-[var(--muted)] hover:text-[var(--text)]"
                                            )}
                                        >
                                            <Icon className="h-4 w-4 shrink-0" />
                                            <span className={cn(current ? "inline" : "hidden sm:inline")}>
                                                {slide.label}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <SocialLinks className="items-center justify-center" />
                    </div>
                </div>
            </Container>
        </section>
    );
}
