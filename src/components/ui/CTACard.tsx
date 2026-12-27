import GradientButton from "@/components/ui/GradientButton";

type CTACardProps = { title: string; text: string; href?: string; button?: string };

/** Sidebar card that invites the visitor to get in touch */
export default function CTACard({ title, text, href = "/contact", button = "Start a Project" }: CTACardProps) {
    return (
        <div className="rainbow-border rounded-[2rem]">
            <div className="rounded-[1.95rem] bg-[var(--surface)] p-6">
                <p className="font-heading text-lg font-bold text-[var(--text)]">{title}</p>
                <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{text}</p>
                <div className="mt-5">
                    <GradientButton href={href} className="w-full">
                        {button}
                    </GradientButton>
                </div>
            </div>
        </div>
    );
}
