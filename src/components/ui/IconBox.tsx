import { cn } from "@/lib/utils";

const sizes = {
    sm: { box: "h-11 w-11", icon: "h-5 w-5" },
    /** 44px on phones, 48px from the sm breakpoint */
    responsive: { box: "h-11 w-11 sm:h-12 sm:w-12", icon: "h-5 w-5" },
    md: { box: "h-12 w-12", icon: "h-5 w-5" },
    lg: { box: "h-14 w-14", icon: "h-6 w-6" },
    xl: { box: "h-16 w-16 rounded-3xl", icon: "h-7 w-7" },
};

type IconBoxProps = {
    icon: React.ComponentType<{ className?: string }>;
    size?: keyof typeof sizes;
    className?: string;
    iconClassName?: string;
};

/** White icon on a rainbow square */
export default function IconBox({ icon: Icon, size = "md", className, iconClassName }: IconBoxProps) {
    return (
        <span
            className={cn(
                "rainbow-bg grid shrink-0 place-items-center rounded-2xl shadow-[var(--shadow-glow)]",
                sizes[size].box,
                className
            )}
        >
            <Icon className={cn(sizes[size].icon, "text-white", iconClassName)} />
        </span>
    );
}
