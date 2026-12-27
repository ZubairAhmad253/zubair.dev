"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Mail, MessageCircle, TriangleAlert } from "lucide-react";
import GradientButton from "@/components/ui/GradientButton";
import { services } from "@/data/services";
import { gmailLink, whatsappLink } from "@/lib/site";

const projectTypes = [...services.map((service) => service.title), "Full Stack Web App", "Something else"];
const budgets = ["Not sure yet", "Under $500", "$500 – $1,500", "$1,500 – $3,000", "$3,000+"];

type Status = "idle" | "sending" | "sent" | "gmail" | "whatsapp" | "failed";

const messages: Partial<Record<Status, string>> = {
    sent: "Thank you! Your message has been sent and I will reply soon.",
    gmail: "Your message is ready in Gmail — just press send and I will reply soon.",
    whatsapp: "Your message is ready in WhatsApp — just press send and I will reply soon.",
    failed: "Sorry, the message could not be sent. Please try again, or use WhatsApp instead.",
};

const inputClasses =
    "w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-3.5 text-sm text-[var(--text)] outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--border-strong)] focus:ring-2 focus:ring-cyan-400/30";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <label className="grid gap-2">
            <span className="font-code text-xs uppercase tracking-[0.2em] text-[var(--muted)]">{label}</span>
            {children}
        </label>
    );
}

function SelectField({ label, name, options }: { label: string; name: string; options: string[] }) {
    return (
        <Field label={label}>
            <select name={name} className={inputClasses} defaultValue={options[0]}>
                {options.map((option) => (
                    <option key={option}>{option}</option>
                ))}
            </select>
        </Field>
    );
}

type ContactFormProps = {
    /** True when the server can send email itself; otherwise "Send via Email" opens Gmail */
    canSendEmail: boolean;
};

export default function ContactForm({ canSendEmail }: ContactFormProps) {
    const [status, setStatus] = useState<Status>("idle");

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const form = event.currentTarget;
        const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
        const data = Object.fromEntries(
            [...new FormData(form)].map(([key, value]) => [key, String(value).trim()])
        ) as Record<string, string>;

        const body = `Name: ${data.name}\nEmail: ${data.email}\nProject type: ${data.type}\nBudget: ${data.budget}\n\n${data.message}`;

        if (submitter?.value === "whatsapp") {
            window.open(whatsappLink(`Hi Zubair! I have a project inquiry.\n\n${body}`), "_blank", "noopener,noreferrer");
            setStatus("whatsapp");
            return;
        }

        if (!canSendEmail) {
            const subject = `Project Inquiry — ${data.type} — ${data.name}`;
            window.open(gmailLink(subject, body), "_blank", "noopener,noreferrer");
            setStatus("gmail");
            return;
        }

        setStatus("sending");
        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });
            if (!response.ok) throw new Error(String(response.status));
            form.reset();
            setStatus("sent");
        } catch {
            setStatus("failed");
        }
    };

    const message = messages[status];
    const failed = status === "failed";
    const StatusIcon = failed ? TriangleAlert : CheckCircle2;

    return (
        <form onSubmit={handleSubmit} className="grid gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Your name">
                    <input
                        name="name"
                        required
                        maxLength={100}
                        autoComplete="name"
                        placeholder="John Smith"
                        className={inputClasses}
                    />
                </Field>

                <Field label="Email">
                    <input
                        name="email"
                        type="email"
                        required
                        maxLength={200}
                        autoComplete="email"
                        placeholder="you@company.com"
                        className={inputClasses}
                    />
                </Field>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
                <SelectField label="Project type" name="type" options={projectTypes} />
                <SelectField label="Budget" name="budget" options={budgets} />
            </div>

            <Field label="Tell me about your project">
                <textarea
                    name="message"
                    required
                    rows={6}
                    maxLength={5000}
                    placeholder="What are you building, who is it for, and when do you need it?"
                    className={`${inputClasses} resize-y`}
                />
            </Field>

            {/* Spam trap: invisible to people and screen readers */}
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

            <div className="grid gap-3 sm:grid-cols-2">
                <GradientButton type="submit" value="email" icon={false} disabled={status === "sending"}>
                    <Mail className="h-4 w-4 shrink-0" />
                    {status === "sending" ? "Sending…" : "Send via Email"}
                </GradientButton>

                <GradientButton
                    type="submit"
                    value="whatsapp"
                    variant="secondary"
                    icon={false}
                    disabled={status === "sending"}
                >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    Send via WhatsApp
                </GradientButton>
            </div>

            <div role="status">
                {message && (
                    <div
                        className={`flex items-start gap-3 rounded-2xl border px-4 py-3 ${
                            failed ? "border-red-500/25 bg-red-500/10" : "border-green-500/25 bg-green-500/10"
                        }`}
                    >
                        <StatusIcon
                            className={`mt-0.5 h-5 w-5 shrink-0 ${
                                failed ? "text-red-600 dark:text-red-400" : "text-green-600 dark:text-green-400"
                            }`}
                        />
                        <p className="text-sm leading-6 text-[var(--text)]">{message}</p>
                    </div>
                )}
            </div>
        </form>
    );
}
