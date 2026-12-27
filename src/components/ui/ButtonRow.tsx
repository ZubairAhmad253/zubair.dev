import { cn } from "@/lib/utils";

/** Centred call-to-action buttons: stacked on phones, side by side from sm */
export default function ButtonRow({ children, className }: { children: React.ReactNode; className?: string }) {
    return (
        <div className={cn("flex flex-col items-center justify-center gap-4 sm:flex-row", className)}>{children}</div>
    );
}
