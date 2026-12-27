import { cn } from "@/lib/utils";

type LabelProps = { children: React.ReactNode; className?: string };

/** Small uppercase code-style label above a title or block */
export default function Label({ children, className }: LabelProps) {
    return (
        <p className={cn("font-code text-xs uppercase tracking-[0.3em] text-[var(--muted)]", className)}>
            {children}
        </p>
    );
}
