import { cn } from "@/lib/utils";

type RainbowPanelProps = React.ComponentProps<"div"> & {
    /** Classes for the surface inside the rainbow border */
    innerClassName?: string;
};

/** Large surface with the rainbow border around it */
export default function RainbowPanel({ className, innerClassName, children, ...props }: RainbowPanelProps) {
    return (
        <div className={cn("rainbow-border rounded-[2.4rem]", className)} {...props}>
            <div
                className={cn(
                    "h-full rounded-[2.35rem] bg-[var(--surface)] p-6 shadow-[var(--shadow-glow)] sm:p-8",
                    innerClassName
                )}
            >
                {children}
            </div>
        </div>
    );
}
