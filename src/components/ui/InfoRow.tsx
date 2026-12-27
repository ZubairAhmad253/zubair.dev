import { cn } from "@/lib/utils";

type InfoRowProps = {
    /** Icon or dot shown before the text */
    icon: React.ReactNode;
    children: React.ReactNode;
    className?: string;
    textClassName?: string;
};

/** Bordered row with an icon and one line of text (features, checklists, facts) */
export default function InfoRow({ icon, children, className, textClassName }: InfoRowProps) {
    return (
        <div
            className={cn(
                "flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-3",
                className
            )}
        >
            {icon}
            <span className={cn("text-sm text-[var(--muted)]", textClassName)}>{children}</span>
        </div>
    );
}
