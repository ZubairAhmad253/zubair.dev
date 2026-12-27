import { BriefcaseBusiness, CalendarDays, CheckCircle2, MapPin } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import GradientButton from "@/components/ui/GradientButton";
import Card from "@/components/ui/Card";
import Chip from "@/components/ui/Chip";
import IconBox from "@/components/ui/IconBox";
import InfoRow from "@/components/ui/InfoRow";
import Label from "@/components/ui/Label";
import StatusBadge from "@/components/ui/StatusBadge";
import { cv } from "@/data/cv";
import { experience } from "@/data/experience";

export default function Experience() {
    return (
        <section id="experience" className="py-16 sm:py-24">
            <Container>
                <div data-gsap-reveal>
                    <SectionHeading
                        eyebrow="Experience"
                        title="Where I work now, and how I got here."
                        description="From data entry to full stack development: every role since 2022, starting with the current one."
                    />
                </div>

                <div className="mx-auto mt-14 grid max-w-5xl gap-8" data-gsap-stagger>
                    {experience.map((job) => (
                        <div key={job.company} data-gsap-item className="rainbow-border rounded-[2.4rem]">
                            <div className="relative overflow-hidden rounded-[2.35rem] bg-[var(--surface)] p-6 shadow-[var(--shadow-glow)] sm:p-8 lg:p-10">
                                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/5 via-fuchsia-500/5 to-orange-400/5" />

                                <div className="relative grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
                                    <div>
                                        <div className="flex items-start gap-4">
                                            <IconBox icon={BriefcaseBusiness} size="lg" />

                                            <div>
                                                {job.current && (
                                                    <StatusBadge className="mb-2">Currently working</StatusBadge>
                                                )}

                                                <h3 className="font-heading text-2xl font-black text-[var(--text)] sm:text-3xl">
                                                    {job.role}
                                                </h3>

                                                <p className="mt-1 font-heading text-base font-bold">
                                                    <span className="rainbow-text">{job.company}</span>
                                                </p>
                                            </div>
                                        </div>

                                        <div className="mt-6 grid gap-3">
                                            <InfoRow
                                                icon={<span className="rainbow-bg h-2 w-2 shrink-0 rounded-full" />}
                                                textClassName="font-medium text-[var(--text)]"
                                            >
                                                {job.product}
                                            </InfoRow>

                                            <div className="grid gap-3 sm:grid-cols-2">
                                                <InfoRow icon={<MapPin className="h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400" />}>
                                                    {job.location}
                                                </InfoRow>

                                                <InfoRow
                                                    icon={
                                                        <CalendarDays className="h-4 w-4 shrink-0 text-fuchsia-600 dark:text-fuchsia-400" />
                                                    }
                                                >
                                                    {job.period}
                                                </InfoRow>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <Label>What I do</Label>

                                        <p className="mt-4 text-base leading-8 text-[var(--muted)]">
                                            {job.description}
                                        </p>

                                        <div className="mt-6 grid gap-3">
                                            {job.highlights.map((item) => (
                                                <div key={item} className="flex items-start gap-3">
                                                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600 dark:text-green-400" />
                                                    <span className="text-sm leading-7 text-[var(--text)]">{item}</span>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="mt-7 flex flex-wrap gap-2">
                                            {job.tech.map((tech) => (
                                                <Chip key={tech}>{tech}</Chip>
                                            ))}
                                        </div>

                                        {job.projectSlug && (
                                            <div className="mt-7">
                                                <GradientButton
                                                    href={`/projects/${job.projectSlug}`}
                                                    variant="secondary"
                                                >
                                                    View the BadrGo Project
                                                </GradientButton>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                {/* Earlier roles come from the CV, so both always say the same */}
                <h3 className="mt-14 text-center font-heading text-2xl font-black text-[var(--text)]">Before that</h3>

                <div className="mx-auto mt-8 grid max-w-5xl gap-6 md:grid-cols-2" data-gsap-stagger>
                    {cv.experience.slice(1).map((job) => (
                        <Card key={job.period} data-gsap-item>
                            <p className="font-code text-xs text-[var(--muted)]">{job.period}</p>
                            <h4 className="mt-3 font-heading text-lg font-bold text-[var(--text)]">{job.role}</h4>
                            <p className="mt-1 text-sm text-[var(--muted)]">
                                <span className="rainbow-text font-bold">{job.company}</span> · {job.location}
                            </p>

                            <ul className="mt-5 grid gap-3">
                                {job.highlights.map((item) => (
                                    <li key={item} className="flex items-start gap-3">
                                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-green-600 dark:text-green-400" />
                                        <span className="text-sm leading-7 text-[var(--muted)]">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </Card>
                    ))}
                </div>
            </Container>
        </section>
    );
}
