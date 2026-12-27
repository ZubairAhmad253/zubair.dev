import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import { notFound } from "next/navigation";
import { CheckCircle2, Lightbulb, Target, Trophy } from "lucide-react";
import PageShell from "@/components/layout/PageShell";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import GradientButton from "@/components/ui/GradientButton";
import CTACard from "@/components/ui/CTACard";
import Card from "@/components/ui/Card";
import Chip from "@/components/ui/Chip";
import IconBox from "@/components/ui/IconBox";
import JsonLd from "@/components/ui/JsonLd";
import Label from "@/components/ui/Label";
import NextLinkSection from "@/components/ui/NextLinkSection";
import RainbowPanel from "@/components/ui/RainbowPanel";
import { caseStudies, getCaseStudy } from "@/data/caseStudies";
import { getProject } from "@/data/projects";
import { caseStudyData } from "@/lib/structuredData";
import { twoDigits } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const study = getCaseStudy(slug);

    if (!study) return {};

    return pageMeta({
        title: `${study.title} — Case Study`,
        description: `${study.challenge} ${study.solution}`,
        path: `/case-studies/${study.slug}`,
    });
}

export default async function CaseStudyPage({ params }: Props) {
    const { slug } = await params;
    const study = getCaseStudy(slug);

    if (!study) notFound();

    const related = study.relatedProject ? getProject(study.relatedProject) : undefined;
    const index = caseStudies.findIndex((item) => item.slug === study.slug);
    const next = caseStudies[(index + 1) % caseStudies.length];

    const summary = [
        { label: "Challenge", text: study.challenge, icon: Target, color: "text-cyan-600 dark:text-cyan-400" },
        { label: "Solution", text: study.solution, icon: Lightbulb, color: "text-fuchsia-600 dark:text-fuchsia-400" },
        { label: "Result", text: study.result, icon: Trophy, color: "text-orange-600 dark:text-orange-400" },
    ];

    return (
        <PageShell>
            <JsonLd data={caseStudyData(study)} />
            <PageHero
                eyebrow="Case Study"
                title={study.title}
                description="How I think through a real problem — from the goal to the final, polished result."
                backHref="/projects#case-studies"
                backLabel="All case studies"
            />

            <section className="py-8 sm:py-12">
                <Container>
                    <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-3" data-gsap-stagger>
                        {summary.map(({ label, text, icon: Icon, color }) => (
                            <Card key={label} data-gsap-item>
                                <div className="mb-3 flex items-center gap-2">
                                    <Icon className={`h-4 w-4 ${color}`} />
                                    <Label className="tracking-[0.25em]">{label}</Label>
                                </div>
                                <p className="text-sm leading-7 text-[var(--text)]">{text}</p>
                            </Card>
                        ))}
                    </div>
                </Container>
            </section>

            <section className="py-8 sm:py-12">
                <Container>
                    <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.2fr_0.8fr]">
                        <RainbowPanel data-gsap-reveal>
                            <div className="mb-8 flex items-center gap-4">
                                <IconBox icon={study.icon} size="lg" />
                                <div>
                                    <Label>My approach</Label>
                                    <p className="mt-1 font-heading text-xl font-bold text-[var(--text)]">
                                        Step by step thinking
                                    </p>
                                </div>
                            </div>

                            <div className="grid gap-5">
                                {study.approach.map((step, stepIndex) => (
                                    <div key={step.title} className="flex gap-4">
                                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] font-code text-xs font-bold text-[var(--text)]">
                                            {twoDigits(stepIndex + 1)}
                                        </span>
                                        <div>
                                            <p className="font-heading text-base font-bold text-[var(--text)]">
                                                {step.title}
                                            </p>
                                            <p className="mt-1 text-sm leading-7 text-[var(--muted)]">{step.text}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </RainbowPanel>

                        <aside className="grid content-start gap-6">
                            <Card>
                                <Label>Deliverables</Label>
                                <div className="mt-5 grid gap-3">
                                    {study.deliverables.map((item) => (
                                        <div key={item} className="flex items-start gap-3">
                                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600 dark:text-green-400" />
                                            <span className="text-sm text-[var(--text)]">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </Card>

                            <Card>
                                <Label>Tech</Label>
                                <div className="mt-5 flex flex-wrap gap-2">
                                    {study.tech.map((tech) => (
                                        <Chip key={tech}>{tech}</Chip>
                                    ))}
                                </div>
                            </Card>

                            {related && (
                                <Card>
                                    <Label>See it in a real project</Label>
                                    <p className="mt-3 font-heading text-lg font-bold text-[var(--text)]">
                                        {related.title}
                                    </p>
                                    <div className="mt-5">
                                        <GradientButton
                                            href={`/projects/${related.slug}`}
                                            variant="secondary"
                                            className="w-full"
                                        >
                                            View Project
                                        </GradientButton>
                                    </div>
                                </Card>
                            )}

                            <CTACard
                                title="Have a similar problem?"
                                text="Let's talk about your website and how to improve it."
                            />
                        </aside>
                    </div>
                </Container>
            </section>

            <NextLinkSection label="Next Case Study" title={next.title} href={`/case-studies/${next.slug}`} />
        </PageShell>
    );
}
