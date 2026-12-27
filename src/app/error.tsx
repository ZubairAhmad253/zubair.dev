"use client";

import { useEffect } from "react";
import { TriangleAlert } from "lucide-react";
import PageShell from "@/components/layout/PageShell";
import GradientButton from "@/components/ui/GradientButton";
import MessagePanel from "@/components/ui/MessagePanel";

type ErrorPageProps = { error: Error & { digest?: string }; unstable_retry: () => void };

export default function ErrorPage({ error, unstable_retry }: ErrorPageProps) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <PageShell>
            <MessagePanel
                icon={TriangleAlert}
                code="Oops"
                title="Something went wrong."
                text="This page ran into a problem. Please try again, or go back to the home page."
            >
                <GradientButton onClick={unstable_retry} icon={false}>
                    Try Again
                </GradientButton>
                <GradientButton href="/" variant="secondary">
                    Back to Home
                </GradientButton>
            </MessagePanel>
        </PageShell>
    );
}
