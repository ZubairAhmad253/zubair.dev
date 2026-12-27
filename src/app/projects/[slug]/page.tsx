import type { Metadata } from "next";
import { pageMeta } from "@/lib/site";
import { notFound } from "next/navigation";
import { CheckCircle2, ExternalLink, Target, Wand2 } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import PageShell from "@/components/layout/PageShell";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import GradientButton from "@/components/ui/GradientButton";
import ImageReveal from "@/components/ui/ImageReveal";
import ButtonRow from "@/components/ui/ButtonRow";
import CTACard from "@/components/ui/CTACard";
import Card from "@/components/ui/Card";
import Chip from "@/components/ui/Chip";
import JsonLd from "@/components/ui/JsonLd";
import InfoRow from "@/components/ui/InfoRow";
import Label from "@/components/ui/Label";
import NextLinkSection from "@/components/ui/NextLinkSection";
import RainbowPanel from "@/components/ui/RainbowPanel";
import { projectData } from "@/lib/structuredData";
import { getProject, projects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const project = getProject(slug);

    if (!project) return {};

    return pageMeta({
        title: project.title,
        description: project.description,
        path: `/projects/${project.slug}`,
        ownShareImage: true,
    });
}

export default async function ProjectPage({ params }: Props) {
    const { slug } = await params;
    const project = getProject(slug);

    if (!project) notFound();

    const index = projects.findIndex((item) => item.slug === project.slug);
    const next = projects[(index + 1) % projects.length];

    const summary = [
        { label: "Problem", text: project.problem, icon: Target, color: "text-cyan-600 dark:text-cyan-400" },
        { label: "Solution", text: project.solution, icon: Wand2, color: "text-fuchsia-600 dark:text-fuchsia-400" },
    ];

    return (
        <PageShell>
            <JsonLd data={projectData(project)} />
            <PageHero
                eyebrow={`Case Study · ${project.category}`}
                title={project.title}
                description={project.description}
                backHref="/projects"
                backLabel="All projects"
            >
                <ButtonRow>
                    <GradientButton href={project.liveUrl} icon={false}>
                        <ExternalLink className="h-4 w-4 shrink-0" />
                        Live Preview
                    </GradientButton>

                    {project.githubUrl ? (
                        <GradientButton href={project.githubUrl} variant="secondary" icon={false}>
                            <FaGithub className="h-4 w-4 shrink-0" />
                            View Code
                        </GradientButton>
                    ) : (
                        <GradientButton href="/contact" variant="secondary">
                            Start a Similar Project
                        </GradientButton>
                    )}
                </ButtonRow>
            </PageHero>

            <section className="pb-12">
                <Container>
                    <RainbowPanel
                        data-gsap-reveal
                        className="mx-auto max-w-6xl"
                        innerClassName="h-auto p-3 sm:p-4"
                    >
                        <ImageReveal
                            parallax
                            src={project.image}
                            alt={project.title}
                            preload
                            className="aspect-video rounded-[1.8rem]"
                            imageClassName="object-cover object-top"
                            sizes="(max-width: 1200px) 94vw, 1150px"
                        />
                    </RainbowPanel>
                </Container>
            </section>

            <section className="py-8 sm:py-12">
                <Container>
                    <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.2fr_0.8fr]">
                        <div className="grid gap-6" data-gsap-stagger>
                            <Card data-gsap-item className="sm:p-8">
                                <Label>Overview</Label>
                                <p className="mt-4 text-base leading-8 text-[var(--muted)]">{project.overview}</p>
                            </Card>

                            <div className="grid gap-6 sm:grid-cols-2">
                                {summary.map(({ label, text, icon: Icon, color }) => (
                                    <Card key={label} data-gsap-item>
                                        <div className="mb-3 flex items-center gap-2">
                                            <Icon className={`h-4 w-4 ${color}`} />
                                            <Label className="tracking-[0.25em]">{label}</Label>
                                        </div>
                                        <p className="text-sm leading-7 text-[var(--muted)]">{text}</p>
                                    </Card>
                                ))}
                            </div>

                            <Card data-gsap-item className="sm:p-8">
                                <Label>Key Features</Label>

                                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                                    {project.features.map((feature) => (
                                        <InfoRow
                                            key={feature}
                                            icon={<CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600 dark:text-green-400" />}
                                            className="items-start"
                                            textClassName="text-[var(--text)]"
                                        >
                                            {feature}
                                        </InfoRow>
                                    ))}
                                </div>
                            </Card>
                        </div>

                        <aside className="grid content-start gap-6">
                            <Card>
                                <Label>Tech Stack</Label>
                                <div className="mt-5 flex flex-wrap gap-2">
                                    {project.tech.map((tech) => (
                                        <Chip key={tech}>{tech}</Chip>
                                    ))}
                                </div>
                            </Card>

                            <Card>
                                <Label>Links</Label>
                                <div className="mt-5 grid gap-3">
                                    <GradientButton href={project.liveUrl} icon={false} className="w-full">
                                        <ExternalLink className="h-4 w-4 shrink-0" />
                                        Open Live Site
                                    </GradientButton>
                                    {project.githubUrl && (
                                        <GradientButton
                                            href={project.githubUrl}
                                            variant="secondary"
                                            icon={false}
                                            className="w-full"
                                        >
                                            <FaGithub className="h-4 w-4 shrink-0" />
                                            GitHub Repository
                                        </GradientButton>
                                    )}
                                </div>
                            </Card>

                            <CTACard
                                title="Want a project like this?"
                                text="Tell me about your idea and I will reply with how I would build it."
                            />
                        </aside>
                    </div>
                </Container>
            </section>

            {project.gallery && (
                <section className="py-8 sm:py-12">
                    <Container>
                        <div data-gsap-reveal className="mx-auto max-w-6xl">
                            <Label className="text-center tracking-[0.35em]">Inside the project</Label>

                            {/* The columns follow the image shapes, so both screenshots are equally high */}
                            <div className="mt-8 grid gap-6 sm:grid-cols-[1.6fr_0.462fr]">
                                <ImageReveal
                                    src={`/images/projects/gallery/${project.slug}-desktop.webp`}
                                    alt={`${project.title}: a section on desktop`}
                                    className="aspect-[1424/890] rounded-[1.2rem] sm:rounded-[1.8rem]"
                                    sizes="(max-width: 640px) 92vw, 880px"
                                />
                                <ImageReveal
                                    src={`/images/projects/gallery/${project.slug}-mobile.webp`}
                                    alt={`${project.title}: on a phone`}
                                    className="mx-auto aspect-[585/1266] w-3/5 rounded-[1.6rem] sm:w-full sm:rounded-[1.4rem]"
                                    sizes="(max-width: 640px) 56vw, 260px"
                                />
                            </div>
                        </div>
                    </Container>
                </section>
            )}

            <NextLinkSection label="Next Project" title={next.title} href={`/projects/${next.slug}`} />
        </PageShell>
    );
}
