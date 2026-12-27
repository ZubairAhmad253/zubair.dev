import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import IconBox from "@/components/ui/IconBox";
import Label from "@/components/ui/Label";

type NextLinkSectionProps = { label: string; title: string; href: string };

/** Full-width link to the next project / case study at the end of a detail page */
export default function NextLinkSection({ label, title, href }: NextLinkSectionProps) {
    return (
        <section className="pb-16 pt-4 sm:pb-24 sm:pt-8">
            <Container>
                <Link
                    href={href}
                    className="group mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-soft)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-glow)] sm:flex-row sm:items-center sm:p-8"
                >
                    <div>
                        <Label>{label}</Label>
                        <p className="mt-2 font-heading text-2xl font-black text-[var(--text)]">{title}</p>
                    </div>

                    <IconBox icon={ArrowRight} iconClassName="transition-transform group-hover:translate-x-1" />
                </Link>
            </Container>
        </section>
    );
}
