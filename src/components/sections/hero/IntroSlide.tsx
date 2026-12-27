import { Code2 } from "lucide-react";
import { Badge, buttonsClass, Tag, tagsClass, textClass, titleClass } from "@/components/sections/hero/parts";
import GradientButton from "@/components/ui/GradientButton";
import { cn } from "@/lib/utils";

const techStack = ["React", "Next.js", "Node.js", "Express.js", "Python"];
const headline = "Full Stack Developer building".split(" ");

export default function IntroSlide() {
    return (
        <>
            <div className="text-center lg:text-left">
                <Badge hero>Available for full stack work & projects</Badge>

                <h1 className={cn(titleClass, "[perspective:800px]")}>
                    {headline.map((word) => (
                        <span key={word}>
                            <span data-hero="word" className="inline-block">
                                {word}
                            </span>{" "}
                        </span>
                    ))}
                    <span data-hero="accent" className="rainbow-text inline-block">
                        premium web experiences.
                    </span>
                </h1>

                <p data-hero="text" className={textClass}>
                    I build modern, responsive web apps end to end — polished React and Next.js interfaces backed by
                    Node.js, Express.js, and Python.
                </p>

                <div data-hero="buttons" className={buttonsClass}>
                    <GradientButton href="/projects" magnetic>
                        View Projects
                    </GradientButton>
                    <GradientButton href="/contact" variant="secondary">
                        Hire Me
                    </GradientButton>
                </div>

                <div className={tagsClass}>
                    {techStack.map((item) => (
                        <Tag key={item} hero>
                            {item}
                        </Tag>
                    ))}
                </div>
            </div>

            {/* Compact developer card */}
            <div data-depth="28" className="relative mx-auto hidden w-full max-w-sm lg:block">
                <div data-hero="card" className="relative [perspective:1200px]">
                    <div className="rainbow-border rounded-[2rem] transition-transform duration-500 hover:[transform:rotateX(4deg)_rotateY(-4deg)]">
                        <div className="glass rounded-[1.95rem] p-3 sm:p-4">
                            <div className="rounded-[1.6rem] border border-[var(--border)] bg-[var(--surface-soft)] p-4">
                                <div className="mb-4 flex items-center justify-between border-b border-[var(--border)] pb-3">
                                    <div className="flex gap-1.5">
                                        <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                                        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                                        <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                                    </div>

                                    <span className="flex items-center gap-1.5 font-code text-[11px] text-[var(--muted)]">
                                        <Code2 className="h-3.5 w-3.5 text-cyan-700 dark:text-cyan-400" />
                                        developer.ts
                                    </span>
                                </div>

                                <pre className="overflow-hidden font-code text-[11px] leading-6 sm:text-xs">
                                    <code>
                                        <span className="text-cyan-700 dark:text-cyan-400">const</span>{" "}
                                        <span className="text-fuchsia-700 dark:text-fuchsia-400">developer</span>{" "}
                                        <span className="text-[var(--muted)]">= {"{"}</span>
                                        {"\n  "}
                                        <span className="text-orange-700 dark:text-orange-400">name</span>:{" "}
                                        <span className="text-green-700 dark:text-green-400">&quot;Zubair Ahmad&quot;</span>,{"\n  "}
                                        <span className="text-orange-700 dark:text-orange-400">role</span>:{" "}
                                        <span className="text-green-700 dark:text-green-400">&quot;Full Stack Developer&quot;</span>,
                                        {"\n  "}
                                        <span className="text-orange-700 dark:text-orange-400">stack</span>:{" "}
                                        <span className="text-green-700 dark:text-green-400">&quot;Node.js + Python&quot;</span>,{"\n  "}
                                        <span className="text-orange-700 dark:text-orange-400">based</span>:{" "}
                                        <span className="text-green-700 dark:text-green-400">&quot;Doha, Qatar&quot;</span>,{"\n"}
                                        {"};"}
                                    </code>
                                </pre>

                                <div className="mt-4 grid grid-cols-3 gap-2">
                                    {["Full Stack", "Premium UI", "Responsive"].map((item) => (
                                        <span
                                            key={item}
                                            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-2 py-2 text-center font-heading text-[11px] font-bold text-[var(--text)] sm:text-xs"
                                        >
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
