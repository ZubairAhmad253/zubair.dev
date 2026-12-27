import { socials } from "@/data/socials";
import { cn } from "@/lib/utils";

/** Row of round-cornered social buttons that fill with the rainbow on hover */
export default function SocialLinks({ className, linkClassName }: { className?: string; linkClassName?: string }) {
    return (
        <div className={cn("flex flex-wrap gap-3", className)}>
            {socials.map(({ label, href, icon: Icon }) => (
                <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className={cn(
                        "group relative grid h-11 w-11 place-items-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-1 hover:text-white hover:shadow-[var(--shadow-glow)]",
                        linkClassName
                    )}
                >
                    <span className="rainbow-bg absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <Icon className="relative h-5 w-5" />
                </a>
            ))}
        </div>
    );
}
