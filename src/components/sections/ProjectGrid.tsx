"use client";

import { type ReactNode, useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { type ProjectGroup, projectGroups } from "@/data/projectGroups";
import { cn } from "@/lib/utils";

type ProjectGridProps = {
    items: { slug: string; group: ProjectGroup; card: ReactNode }[];
};

/** Project cards with filter buttons. The cards come ready from the server and are only shown or hidden here. */
export default function ProjectGrid({ items }: ProjectGridProps) {
    const [group, setGroup] = useState<ProjectGroup | "all">("all");

    // The page height changed: scroll animations further down need their new positions
    useEffect(() => ScrollTrigger.refresh(), [group]);

    const filters = [
        { key: "all" as const, label: "All", count: items.length },
        ...(Object.keys(projectGroups) as ProjectGroup[]).map((key) => ({
            key,
            label: projectGroups[key],
            count: items.filter((item) => item.group === key).length,
        })),
    ];

    return (
        <>
            <div role="group" aria-label="Filter projects" className="mb-10 flex flex-wrap justify-center gap-2 sm:gap-3">
                {filters.map(({ key, label, count }) => (
                    <button
                        key={key}
                        type="button"
                        aria-pressed={group === key}
                        onClick={() => setGroup(key)}
                        className={cn(
                            "min-h-11 rounded-full border px-4 text-sm font-semibold transition duration-300 active:scale-95 sm:px-5",
                            group === key
                                ? "rainbow-bg border-transparent text-white shadow-[var(--shadow-glow)] [text-shadow:0_1px_2px_rgb(0_0_0/0.35)]"
                                : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                        )}
                    >
                        {label} <span className="font-code text-xs opacity-80">{count}</span>
                    </button>
                ))}
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3" data-gsap-stagger>
                {items.map((item) => (
                    <div key={item.slug} hidden={group !== "all" && item.group !== group}>
                        {item.card}
                    </div>
                ))}
            </div>
        </>
    );
}
