import type { Metadata } from "next";
import { pageMeta, whatsappLink } from "@/lib/site";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Mail, MessageCircle, Users } from "lucide-react";
import PageShell from "@/components/layout/PageShell";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import GradientButton from "@/components/ui/GradientButton";
import ButtonRow from "@/components/ui/ButtonRow";
import Card from "@/components/ui/Card";
import Chip from "@/components/ui/Chip";
import IconBox from "@/components/ui/IconBox";
import JsonLd from "@/components/ui/JsonLd";
import InfoRow from "@/components/ui/InfoRow";
import Label from "@/components/ui/Label";
import RainbowPanel from "@/components/ui/RainbowPanel";
import { serviceData } from "@/lib/structuredData";
import { getService, services } from "@/data/services";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const service = getService(slug);

    if (!service) return {};

    return pageMeta({
        title: service.title,
        description: `${service.desc} ${service.intro}`.slice(0, 158),
        path: `/services/${service.slug}`,
    });
}

const steps = [
    { number: "01", title: "Discover", text: "We talk about your goal, audience, pages, and features." },
    { number: "02", title: "Design Direction", text: "I define the layout, typography, colors, and section flow." },
    { number: "03", title: "Build", text: "I develop a responsive, clean, and fast website or app." },
    { number: "04", title: "Launch", text: "Testing, deployment, domain connection, and handover." },
];

export default async function ServicePage({ params }: Props) {
    const { slug } = await params;
    const service = getService(slug);

    if (!service) notFound();

    const others = services.filter((item) => item.slug !== service.slug).slice(0, 3);

    return (
        <PageShell>
            <JsonLd data={serviceData(service)} />
            <PageHero
                eyebrow="Service"
                title={service.title}
                description={service.intro}
                backHref="/services"
                backLabel="All services"
            >
                <ButtonRow>
                    <GradientButton href="/contact">Start This Project</GradientButton>
                    <GradientButton href="/projects" variant="secondary">
                        See My Work
                    </GradientButton>
                </ButtonRow>
            </PageHero>

            <section className="py-8 sm:py-12">
                <Container>
                    <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.2fr_0.8fr]">
                        <RainbowPanel data-gsap-reveal>
                            <div className="mb-6 flex items-center gap-4">
                                <IconBox icon={service.icon} size="lg" />
                                <div>
                                    <Label>What&apos;s included</Label>
                                    <p className="mt-1 font-heading text-xl font-bold text-[var(--text)]">
                                        Everything you need to launch
                                    </p>
                                </div>
                            </div>

                            <div className="grid gap-3">
                                {service.includes.map((item) => (
                                    <InfoRow
                                        key={item}
                                        icon={<CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600 dark:text-green-400" />}
                                        className="items-start"
                                        textClassName="text-[var(--text)]"
                                    >
                                        {item}
                                    </InfoRow>
                                ))}
                            </div>
                        </RainbowPanel>

                        <aside className="grid content-start gap-6">
                            <Card>
                                <div className="flex items-center gap-2">
                                    <Users className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                                    <Label>Ideal for</Label>
                                </div>
                                <div className="mt-5 grid gap-2">
                                    {service.idealFor.map((item) => (
                                        <div key={item} className="flex items-center gap-2 text-sm text-[var(--muted)]">
                                            <span className="rainbow-bg h-2 w-2 rounded-full" />
                                            {item}
                                        </div>
                                    ))}
                                </div>
                            </Card>

                            <Card>
                                <Label>Tech I use</Label>
                                <div className="mt-5 flex flex-wrap gap-2">
                                    {service.tech.map((tech) => (
                                        <Chip key={tech}>{tech}</Chip>
                                    ))}
                                </div>
                            </Card>

                            <Card>
                                <p className="font-heading text-lg font-bold text-[var(--text)]">
                                    Have questions first?
                                </p>
                                <div className="mt-5 grid gap-3">
                                    <GradientButton href="/contact" icon={false} className="w-full">
                                        <Mail className="h-4 w-4 shrink-0" />
                                        Send a Message
                                    </GradientButton>
                                    <GradientButton
                                        href={whatsappLink()}
                                        variant="secondary"
                                        icon={false}
                                        className="w-full"
                                    >
                                        <MessageCircle className="h-4 w-4 shrink-0" />
                                        WhatsApp
                                    </GradientButton>
                                </div>
                            </Card>
                        </aside>
                    </div>
                </Container>
            </section>

            <section className="py-8 sm:py-12">
                <Container>
                    <div className="mx-auto max-w-6xl">
                        <Label className="text-center tracking-[0.35em]">How we will work</Label>
                        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" data-gsap-stagger>
                            {steps.map((step) => (
                                <Card key={step.number} data-gsap-item>
                                    <span className="rainbow-bg grid h-12 w-12 place-items-center rounded-2xl font-code text-sm font-bold text-white shadow-[var(--shadow-glow)]">
                                        {step.number}
                                    </span>
                                    <p className="mt-5 font-heading text-lg font-bold text-[var(--text)]">
                                        {step.title}
                                    </p>
                                    <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{step.text}</p>
                                </Card>
                            ))}
                        </div>
                    </div>
                </Container>
            </section>

            <section className="pb-16 pt-8 sm:pb-24 sm:pt-12">
                <Container>
                    <div className="mx-auto max-w-6xl">
                        <Label className="text-center tracking-[0.35em]">Other services</Label>
                        <div className="mt-8 grid gap-5 md:grid-cols-3">
                            {others.map((item) => (
                                <Link
                                    key={item.slug}
                                    href={`/services/${item.slug}`}
                                    className="group rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-soft)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-glow)]"
                                >
                                    <div className="flex items-center justify-between">
                                        <IconBox icon={item.icon} size="sm" />
                                        <ArrowRight className="h-5 w-5 text-[var(--muted)] transition group-hover:translate-x-1 group-hover:text-[var(--text)]" />
                                    </div>
                                    <p className="mt-5 font-heading text-lg font-bold text-[var(--text)]">
                                        {item.title}
                                    </p>
                                    <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{item.desc}</p>
                                </Link>
                            ))}
                        </div>
                    </div>
                </Container>
            </section>
        </PageShell>
    );
}
