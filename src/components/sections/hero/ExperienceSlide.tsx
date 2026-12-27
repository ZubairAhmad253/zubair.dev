import Image from "next/image";
import { BriefcaseBusiness, MapPin } from "lucide-react";
import { Badge, buttonsClass, Tag, tagsClass, textClass, titleClass } from "@/components/sections/hero/parts";
import GradientButton from "@/components/ui/GradientButton";

const experienceTech = ["Node.js", "Express.js", "Python", "React", "Next.js"];

export default function ExperienceSlide() {
    return (
        <>
            <div className="slide-stagger text-center lg:text-left">
                <Badge live>Currently working · Badr Technology LLC</Badge>

                <h2 className={titleClass}>
                    Support Engineer at <span className="rainbow-text">Badr Technology.</span>
                </h2>

                <p className={textClass}>
                    Supporting and building BadrGo — Qatar&apos;s ride-hailing platform — with full stack solutions in
                    Node.js, Express.js, and Python.
                </p>

                <div className={buttonsClass}>
                    <GradientButton href="/about" magnetic>
                        View Experience
                    </GradientButton>
                    <GradientButton href="/projects/badrgo" variant="secondary">
                        BadrGo Project
                    </GradientButton>
                </div>

                <div className={tagsClass}>
                    {experienceTech.map((item) => (
                        <Tag key={item}>{item}</Tag>
                    ))}
                </div>
            </div>

            <div data-depth="24" className="relative mx-auto hidden w-full max-w-md lg:block">
                <div className="slide-wipe">
                    <div className="rainbow-border rounded-[2rem]">
                        <div className="relative overflow-hidden rounded-[1.95rem] bg-[var(--surface)] p-2 sm:p-3">
                            <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem]">
                                <Image
                                    src="/images/projects/badrgo.webp"
                                    alt="BadrGo ride-hailing website"
                                    fill
                                    sizes="(max-width: 1024px) 92vw, 520px"
                                    className="object-cover object-top"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                            </div>

                            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-black/55 px-4 py-3 text-white backdrop-blur-xl sm:bottom-7 sm:left-7 sm:right-7">
                                <div>
                                    <p className="font-heading text-sm font-bold sm:text-base">BadrGo — Ride-Hailing</p>
                                    <p className="mt-0.5 flex items-center gap-1 text-[11px] text-white/70 sm:text-xs">
                                        <MapPin className="h-3 w-3" />
                                        Doha, Qatar
                                    </p>
                                </div>

                                <span className="rainbow-bg grid h-10 w-10 shrink-0 place-items-center rounded-xl">
                                    <BriefcaseBusiness className="h-4 w-4 text-white" />
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
