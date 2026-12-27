import { cn } from "@/lib/utils";

/** Pulsing green "available / live" dot */
export default function StatusDot({ className }: { className?: string }) {
    return (
        <span className={cn("relative flex h-2 w-2", className)}>
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex h-full w-full rounded-full bg-green-400" />
        </span>
    );
}
