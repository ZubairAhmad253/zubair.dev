import { Compass } from "lucide-react";
import PageShell from "@/components/layout/PageShell";
import GradientButton from "@/components/ui/GradientButton";
import MessagePanel from "@/components/ui/MessagePanel";

export default function NotFound() {
    return (
        <PageShell>
            <MessagePanel
                icon={Compass}
                code="404"
                title="This page got lost."
                text="The page you are looking for doesn't exist or has been moved. Let's get you back on track."
            >
                <GradientButton href="/">Back to Home</GradientButton>
                <GradientButton href="/projects" variant="secondary">
                    View Projects
                </GradientButton>
            </MessagePanel>
        </PageShell>
    );
}
