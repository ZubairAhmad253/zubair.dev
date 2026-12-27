"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

type ImageRevealProps = {
    src: string | StaticImageData;
    alt: string;
    className?: string;
    imageClassName?: string;
    /** Main image of the page: preloaded and shown without the fade-in */
    preload?: boolean;
    sizes?: string;
    /** Wipe the image in when it scrolls into view */
    reveal?: boolean;
    /** Image drifts inside its frame while scrolling */
    parallax?: boolean;
};

export default function ImageReveal({
    src,
    alt,
    className,
    imageClassName,
    preload = false,
    sizes = "(max-width: 768px) 100vw, 50vw",
    reveal = false,
    parallax = false,
}: ImageRevealProps) {
    const [loaded, setLoaded] = useState(preload);

    return (
        <div
            data-gsap-clip={reveal || undefined}
            className={cn(
                "group relative overflow-hidden border border-[var(--border)] bg-[var(--surface-soft)] shadow-[var(--shadow-soft)]",
                className
            )}
        >
            {!loaded && (
                <div className="absolute inset-0 z-10 overflow-hidden bg-[var(--surface-soft)]">
                    <div className="absolute inset-0 animate-pulse bg-[var(--surface-strong)]" />
                    <div className="absolute inset-y-0 -left-1/2 w-1/2 animate-[imageShimmer_1.4s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                </div>
            )}

            <div data-parallax-img={parallax || undefined} className="absolute inset-0">
                <div
                    className={cn(
                        "h-full w-full transition duration-700 ease-out",
                        loaded ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
                    )}
                >
                    <Image
                        src={src}
                        alt={alt}
                        fill
                        preload={preload}
                        sizes={sizes}
                        onLoad={() => setLoaded(true)}
                        className={cn("object-cover transition duration-700 group-hover:scale-[1.03]", imageClassName)}
                    />
                </div>
            </div>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/18 via-transparent to-white/5 opacity-80" />
        </div>
    );
}
