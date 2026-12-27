import Container from "@/components/ui/Container";
import ButtonRow from "@/components/ui/ButtonRow";
import IconBox from "@/components/ui/IconBox";

type MessagePanelProps = {
    icon: React.ComponentType<{ className?: string }>;
    /** Big rainbow text, e.g. "404" */
    code: string;
    title: string;
    text: string;
    /** Buttons */
    children: React.ReactNode;
};

/** Centred full-page message used by the 404 and error pages */
export default function MessagePanel({ icon, code, title, text, children }: MessagePanelProps) {
    return (
        <section className="py-20 sm:py-32">
            <Container>
                <div className="rainbow-border mx-auto max-w-3xl rounded-[2.5rem]">
                    <div className="relative overflow-hidden rounded-[2.45rem] bg-[var(--surface)] px-6 py-16 text-center shadow-[var(--shadow-glow)] sm:px-12">
                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 via-fuchsia-500/10 to-orange-400/10" />

                        <div className="relative">
                            <IconBox icon={icon} size="xl" className="mx-auto mb-7" />
                            <p className="font-display text-5xl sm:text-6xl">
                                <span className="rainbow-text">{code}</span>
                            </p>
                            <h1 className="mt-4 font-display text-xl text-[var(--text)] sm:text-2xl">{title}</h1>
                            <p className="mx-auto mt-4 max-w-md text-base leading-8 text-[var(--muted)]">{text}</p>
                            <ButtonRow className="mt-9">{children}</ButtonRow>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
