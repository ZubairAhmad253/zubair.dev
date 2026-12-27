import {
    BadgeCheck,
    Code2,
    Gauge,
    MonitorSmartphone,
    MousePointerClick,
    Sparkles,
} from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import FeatureCardHeading from "@/components/ui/FeatureCardHeading";

const reasons = [
    {
        icon: MonitorSmartphone,
        title: "Mobile-first quality",
        text: "Every layout is built to work beautifully on mobile, tablet, laptop, and desktop.",
    },
    {
        icon: Sparkles,
        title: "Premium UI taste",
        text: "I focus on spacing, typography, gradients, shadows, and modern interaction.",
    },
    {
        icon: Code2,
        title: "Clean components",
        text: "Reusable frontend structure that is easier to update, scale, and maintain.",
    },
    {
        icon: MousePointerClick,
        title: "Smooth interactions",
        text: "Hover states, scroll reveals, section transitions, and polished micro-animations.",
    },
    {
        icon: Gauge,
        title: "Performance mindset",
        text: "Optimized images, lazy loading, clean assets, and smooth loading strategy.",
    },
    {
        icon: BadgeCheck,
        title: "Client-focused build",
        text: "The goal is not only to look good — the website should help visitors take action.",
    },
];

export default function WhyHireMe() {
    return (
        <section className="py-16 sm:py-24">
            <Container>
                <div data-gsap-reveal>
                    <SectionHeading
                        eyebrow="Why Hire Me"
                        title="Full stack development with premium presentation."
                        description="I care about the full product experience — how it looks, feels, loads, responds, converts, and runs behind the scenes."
                    />
                </div>

                <div
                    className="mt-10 grid sm:mt-14 gap-6 sm:grid-cols-2 lg:grid-cols-3"
                    data-gsap-stagger
                >
                    {reasons.map((reason) => (
                            <div key={reason.title} data-gsap-item>
                                <GlassCard className="group h-full rounded-[2rem] p-5 sm:p-6">
                                    <FeatureCardHeading icon={reason.icon} title={reason.title} />

                                    <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                                        {reason.text}
                                    </p>
                                </GlassCard>
                            </div>
                    ))}
                </div>
            </Container>
        </section>
    );
}