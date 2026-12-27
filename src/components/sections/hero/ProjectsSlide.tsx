import Image from "next/image";
import Link from "next/link";
import { Badge, buttonsClass, Tag, tagsClass, textClass, titleClass } from "@/components/sections/hero/parts";
import GradientButton from "@/components/ui/GradientButton";
import { projects } from "@/data/projects";
import { cn, shortTitle } from "@/lib/utils";

// Client work first; BadrGo already has its own slide
const showcase = projects.filter((project) => project.slug !== "badrgo").slice(0, 3);

export default function ProjectsSlide() {
    return (
        <>
            <div className="slide-stagger text-center lg:text-left">
                <Badge>30+ websites delivered</Badge>

                <h2 className={titleClass}>
                    Websites built for <span className="rainbow-text">real businesses.</span>
                </h2>

                <p className={textClass}>
                    Company websites, platforms and templates — each one designed to look premium, load fast, and turn
                    visitors into customers.
                </p>

                <div className={buttonsClass}>
                    <GradientButton href="/projects" magnetic>
                        View All Projects
                    </GradientButton>
                    <GradientButton href="/contact" variant="secondary">
                        Start a Project
                    </GradientButton>
                </div>

                <div className={tagsClass}>
                    {showcase.map((project) => (
                        <Tag key={project.slug}>{shortTitle(project.title)}</Tag>
                    ))}
                </div>
            </div>

            {/* Screenshot collage */}
            <div data-depth="32" className="relative mx-auto hidden w-full max-w-md lg:block">
                <div className="slide-collage relative aspect-[5/4] w-full">
                    {showcase.map((project, index) => (
                        <Link
                            key={project.slug}
                            href={`/projects/${project.slug}`}
                            className={cn(
                                "group absolute overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-[var(--shadow-glow)] transition-transform duration-500 hover:z-30 hover:scale-[1.03]",
                                index === 0 && "left-0 top-0 z-10 w-[78%]",
                                index === 1 && "right-0 top-[30%] z-20 w-[62%]",
                                index === 2 && "bottom-0 left-[8%] z-10 w-[55%]"
                            )}
                        >
                            <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    sizes="(max-width: 1024px) 70vw, 400px"
                                    className="object-cover object-top"
                                />
                            </div>
                            <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/55 px-3 py-1 font-code text-[10px] text-white backdrop-blur-xl">
                                {shortTitle(project.title)}
                            </span>
                        </Link>
                    ))}
                </div>
            </div>
        </>
    );
}
