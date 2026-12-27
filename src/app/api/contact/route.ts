import { site } from "@/lib/site";

// Sends the contact form to my inbox through Resend (https://resend.com).
// Needs RESEND_API_KEY; without it the form opens Gmail / WhatsApp instead.

const limits = { name: 100, email: 200, type: 100, budget: 50, message: 5000 };
type Field = keyof typeof limits;

export async function POST(request: Request) {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) return Response.json({ error: "Email is not configured" }, { status: 503 });

    let input: Record<string, unknown>;
    try {
        input = Object(await request.json());
    } catch {
        return Response.json({ error: "Invalid request" }, { status: 400 });
    }

    // Hidden field that people never see: bots fill it in. Pretend it worked.
    if (input.website) return Response.json({ ok: true });

    const read = (field: Field) => (typeof input[field] === "string" ? input[field].trim() : "");
    const data = {
        name: read("name"),
        email: read("email"),
        type: read("type"),
        budget: read("budget"),
        message: read("message"),
    };

    const tooLong = (Object.keys(limits) as Field[]).some((field) => data[field].length > limits[field]);
    if (!data.name || !data.message || tooLong || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        return Response.json({ error: "Please check the form" }, { status: 400 });
    }

    try {
        const response = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
            body: JSON.stringify({
                from: process.env.CONTACT_FROM ?? "Portfolio <onboarding@resend.dev>",
                to: [site.email],
                reply_to: data.email,
                subject: `Project Inquiry — ${data.type} — ${data.name}`.replace(/[\r\n]+/g, " "),
                text: `Name: ${data.name}\nEmail: ${data.email}\nProject type: ${data.type}\nBudget: ${data.budget}\n\n${data.message}`,
            }),
            signal: AbortSignal.timeout(10_000),
        });

        if (!response.ok) throw new Error(`Resend answered ${response.status}`);
        return Response.json({ ok: true });
    } catch (error) {
        console.error("Contact form:", error);
        return Response.json({ error: "Could not send the message" }, { status: 502 });
    }
}
