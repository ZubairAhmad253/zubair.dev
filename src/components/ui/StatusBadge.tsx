import StatusDot from "@/components/ui/StatusDot";
import { cn } from "@/lib/utils";

/** Green pill with a pulsing dot, e.g. "Currently working" */
export default function StatusBadge({ children, className }: { children: React.ReactNode; className?: string }) {
    return (
        <span
            className={cn(
                "inline-flex items-center gap-2 rounded-full border border-green-600/25 bg-green-500/10 dark:border-green-400/25 dark:bg-green-400/10 px-3 py-1 text-xs font-semibold text-green-700 dark:text-green-400",
                className
            )}
        >
            <StatusDot />
            {children}
        </span>
    );
}
