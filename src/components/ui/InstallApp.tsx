"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import GradientButton from "@/components/ui/GradientButton";
import { installSteps, openInstallPrompt } from "@/lib/installPrompt";

type InstallAppProps = {
    /** "button" for the footer, "menu" for a row in the mobile menu */
    variant?: "button" | "menu";
};

/** Installs the site as an app, or explains how. Hidden when it already runs as an app. */
export default function InstallApp({ variant = "button" }: InstallAppProps) {
    const [steps, setSteps] = useState("");

    const install = () => setSteps(openInstallPrompt() ? "" : installSteps());

    return (
        <div className="[@media(display-mode:standalone)]:hidden">
            {variant === "menu" ? (
                <button
                    type="button"
                    onClick={install}
                    className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-[var(--muted)] transition hover:bg-[var(--surface-soft)] hover:text-[var(--text)]"
                >
                    <Download className="h-4 w-4" />
                    Install App
                </button>
            ) : (
                <GradientButton variant="secondary" icon={false} onClick={install} className="w-full">
                    <Download className="h-4 w-4 shrink-0" />
                    Install App
                </GradientButton>
            )}

            <p role="status" className="px-4 text-sm leading-6 text-[var(--text)] not-empty:py-2">
                {steps}
            </p>
        </div>
    );
}
