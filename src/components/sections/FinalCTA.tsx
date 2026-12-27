import { Mail, MessageCircle, Rocket } from "lucide-react";
import Container from "@/components/ui/Container";
import GradientButton from "@/components/ui/GradientButton";
import ButtonRow from "@/components/ui/ButtonRow";
import Label from "@/components/ui/Label";
import { gmailLink, whatsappLink } from "@/lib/site";

export default function FinalCTA() {
    return (
        <section id="contact" className="py-16 sm:px-4 sm:py-24">
            <Container>
                <div className="rounded-[2.5rem] rainbow-border" data-gsap-reveal>
                    <div className="relative overflow-hidden rounded-[2.5rem] bg-[var(--surface)] px-6 py-16 text-center shadow-[var(--shadow-glow)] sm:px-10 lg:px-16">
                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 via-fuchsia-500/10 to-orange-400/10" />

                        <div className="relative mx-auto max-w-3xl">
                            <div data-parallax="-0.12" className="rainbow-bg mx-auto mb-7 grid h-16 w-16 place-items-center rounded-3xl shadow-[var(--shadow-glow)]">
                                <Rocket className="h-7 w-7 text-white" />
                            </div>

                            <Label className="tracking-[0.35em]">Start a Project</Label>

                            <h2 className="mt-5 font-display text-[1.35rem] text-[var(--text)] sm:text-3xl lg:text-[2.2rem]">
                                Have a website idea?{" "}
                                <span className="rainbow-text">Let’s build it premium.</span>
                            </h2>

                            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg">
                                I can help you build a modern portfolio, business website, SaaS
                                landing page, or frontend experience with responsive design and
                                smooth animations.
                            </p>

                            <ButtonRow className="mt-9">
                                <GradientButton
                                    magnetic
                                    href={gmailLink()}
                                    icon={false}
                                >
                                    <Mail className="h-4 w-4 shrink-0" />
                                    Email Me
                                </GradientButton>

                                <GradientButton
                                    magnetic
                                    href={whatsappLink()}
                                    variant="secondary"
                                    icon={false}
                                >
                                    <MessageCircle className="h-4 w-4 shrink-0" />
                                    WhatsApp
                                </GradientButton>

                                <GradientButton magnetic href="/contact" variant="secondary">
                                    Project Form
                                </GradientButton>
                            </ButtonRow>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}