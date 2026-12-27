import { cn } from "@/lib/utils";

/** Plain surface card. Extra props (data-gsap-item, data-gsap-reveal...) go to the element. */
export default function Card({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div
            className={cn(
                "rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-soft)]",
                className
            )}
            {...props}
        />
    );
}
