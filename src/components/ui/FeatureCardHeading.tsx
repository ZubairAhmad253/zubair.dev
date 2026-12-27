import IconBox from "@/components/ui/IconBox";
import { cn } from "@/lib/utils";

type FeatureCardHeadingProps = {
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    /** Shown at the end of the icon row instead of the thin line, e.g. "01" */
    number?: string;
    titleClassName?: string;
};

/** Icon + title of a feature card: side by side on phones, stacked from sm */
export default function FeatureCardHeading({ icon, title, number, titleClassName }: FeatureCardHeadingProps) {
    return (
        <>
            <div className="flex items-center gap-4 sm:mb-6 sm:justify-between">
                <IconBox icon={icon} size="responsive" />

                <h3 className="font-heading text-lg font-bold text-[var(--text)] sm:hidden">{title}</h3>

                {number ? (
                    <span className="ml-auto font-code text-xs text-[var(--muted)]">{number}</span>
                ) : (
                    <span className="hidden h-px w-16 bg-gradient-to-r from-transparent via-[var(--border-strong)] to-transparent transition group-hover:w-24 sm:block" />
                )}
            </div>

            <h3 className={cn("hidden font-heading text-lg font-bold text-[var(--text)] sm:block", titleClassName)}>
                {title}
            </h3>
        </>
    );
}
