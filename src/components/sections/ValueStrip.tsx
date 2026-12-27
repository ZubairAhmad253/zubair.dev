import { Code, Gauge, MonitorSmartphone, Palette, Rocket, Sparkles, ShieldCheck, Wand2 } from "lucide-react";
import Marquee from "@/components/ui/Marquee";

const items = [
    { icon: ShieldCheck, text: "Professional Structure" },
    { icon: Wand2, text: "Premium Polish" },
    { icon: MonitorSmartphone, text: "Mobile-first UI" },
    { icon: Sparkles, text: "Smooth Animations" },
    { icon: Palette, text: "Luxury Design" },
    { icon: Gauge, text: "Fast Performance" },
    { icon: Code, text: "Clean Components" },
    { icon: Rocket, text: "Conversion Focused" },
];

export default function ValueStrip() {
    return (
        <section>
            <Marquee className="py-7">
                {items.map((item) => {
                    const Icon = item.icon;

                    return (
                        <div key={item.text} className="rainbow-border rounded-full">
                            <div className="flex items-center gap-3 rounded-full bg-[var(--surface)] px-5 py-2 shadow-[var(--shadow-soft)]">
                                <span className="rainbow-bg grid h-8 w-8 place-items-center rounded-full shadow-[var(--shadow-glow)]">
                                    <Icon className="h-4 w-4 text-white" />
                                </span>
                                <span className="text-sm font-medium text-[var(--muted)]">{item.text}</span>
                            </div>
                        </div>
                    );
                })}
            </Marquee>
        </section>
    );
}
