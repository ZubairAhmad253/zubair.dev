import type { Metadata } from "next";
import { gmailLink, pageMeta, site, whatsappLink } from "@/lib/site";
import { Clock, Mail, MapPin, MessageCircle } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import PageShell from "@/components/layout/PageShell";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import IconBox from "@/components/ui/IconBox";
import Label from "@/components/ui/Label";
import RainbowPanel from "@/components/ui/RainbowPanel";
import StatusDot from "@/components/ui/StatusDot";
import ContactForm from "@/components/sections/ContactForm";
import FAQ from "@/components/sections/FAQ";

export const metadata: Metadata = pageMeta({
    title: "Contact",
    description:
        "Start a project with Zubair Ahmad, Full Stack Developer in Doha, Qatar. Send a message by email or WhatsApp, or read the FAQ.",
    path: "/contact",
});

const channels = [
    {
        icon: Mail,
        label: "Email",
        value: site.email,
        href: gmailLink(),
    },
    {
        icon: MessageCircle,
        label: "WhatsApp",
        value: site.phone.label,
        href: whatsappLink(),
    },
    {
        icon: FaLinkedin,
        label: "LinkedIn",
        value: "Zubair Ahmad",
        href: site.socials.linkedin,
    },
    {
        icon: FaGithub,
        label: "GitHub",
        value: "ZubairAhmad253",
        href: site.socials.github,
    },
];

export default function ContactPage() {
    return (
        <PageShell>
            <PageHero
                eyebrow="Contact"
                title={
                    <>
                        Have a project idea? <span className="rainbow-text">Let&apos;s build it.</span>
                    </>
                }
                description="Tell me what you need — a website, a landing page, or a full stack web app — and I will get back to you with next steps."
            />

            <section className="pb-16 sm:pb-24">
                <Container>
                    <div className="mx-auto grid max-w-6xl gap-8 [&>*]:min-w-0 lg:grid-cols-[1.3fr_0.7fr]">
                        <RainbowPanel id="message" data-gsap-reveal className="scroll-mt-28">
                            <Label>Project inquiry</Label>
                            <h2 className="mt-2 mb-7 font-heading text-2xl font-black text-[var(--text)]">
                                Send me a message
                            </h2>

                            <ContactForm canSendEmail={Boolean(process.env.RESEND_API_KEY)} />
                        </RainbowPanel>

                        <aside className="grid content-start gap-5 [&>*]:min-w-0" data-gsap-stagger>
                            {channels.map((channel) => (
                                <a
                                    key={channel.label}
                                    href={channel.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    data-gsap-item
                                    className="group flex items-center gap-4 rounded-[1.6rem] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow-soft)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-glow)]"
                                >
                                    <IconBox icon={channel.icon} />
                                    <span className="min-w-0">
                                        <span className="block font-code text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">
                                            {channel.label}
                                        </span>
                                        <span className="mt-1 block truncate font-heading text-sm font-bold text-[var(--text)]">
                                            {channel.value}
                                        </span>
                                    </span>
                                </a>
                            ))}

                            <div
                                data-gsap-item
                                className="grid gap-4 rounded-[1.6rem] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow-soft)]"
                            >
                                <div className="flex items-center gap-3">
                                    <MapPin className="h-5 w-5 shrink-0 text-cyan-600 dark:text-cyan-400" />
                                    <span className="text-sm text-[var(--muted)]">Based in Doha, Qatar</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Clock className="h-5 w-5 shrink-0 text-fuchsia-600 dark:text-fuchsia-400" />
                                    <span className="text-sm text-[var(--muted)]">Replies by email or WhatsApp</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <StatusDot className="mx-[5px] h-2.5 w-2.5 shrink-0" />
                                    <span className="text-sm text-[var(--muted)]">Available for new projects</span>
                                </div>
                            </div>
                        </aside>
                    </div>
                </Container>
            </section>

            <FAQ />
        </PageShell>
    );
}
