import { cn } from "@/lib/utils";

type ChipProps = {
    children: React.ReactNode;
    className?: string;
    /** Code-style font (default). Turn off for plain-text tags. */
    mono?: boolean;
};

/** Small rounded tag, e.g. a technology name */
export default function Chip({ children, className, mono = true }: ChipProps) {
    return (
        <span
            className={cn(
                "rounded-full border border-[var(--border)] bg-[var(--surface-soft)] px-3.5 py-2 text-xs text-[var(--muted)]",
                mono && "font-code",
                className
            )}
        >
            {children}
        </span>
    );
}
