import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Phone, Mail, Instagram, MessageCircle, CheckCircle2 } from "lucide-react";
import { site } from "@/lib/site";
import { createServerFn } from "@tanstack/react-start";
import { Resend } from "resend";
const title = "Contact Reliance Homecare — Book a Free Care Assessment";
const description =
  "Call +254 725 475 443, message us on WhatsApp, or request a free in-home care assessment for your family in Nairobi.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

// --- SERVER FUNCTION ---
// This code only runs securely on the Cloudflare server. 
// It never gets sent to the user's browser.
const sendContactEmail = createServerFn({ method: "POST" })
  .validator((data: {
    name: string;
    phone: string;
    email: string;
    careType: string;
    startDate: string;
    message: string;
  }) => data)
  .handler(async ({ data }) => {
    // process.env.RESEND_API_KEY is pulled securely from Cloudflare settings
    const resend = new Resend(process.env.RESEND_API_KEY);

    const textBody = [
      `New Care Assessment Request from ${data.name}:`,
      ``,
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      data.email ? `Email: ${data.email}` : null,
      `Type of care: ${data.careType}`,
      data.startDate ? `Preferred start: ${data.startDate}` : null,
      data.message ? `Details: ${data.message}` : null,
    ]
      .filter((line) => line !== null)
      .join("\n");

    try {
      await resend.emails.send({
        from: "Reliance Website <info@relianceldercare.com>",
        to: "info@relianceldercare.com",
        reply_to: data.email ? data.email : undefined,
        subject: `New Care Assessment Request: ${data.name}`,
        text: textBody,
      });
      return { success: true };
    } catch (error) {
      console.error("Resend error:", error);
      return { success: false, error: "Failed to send email" };
    }
  });


// --- CLIENT COMPONENT ---
const careTypes = [
  { value: "Elder Care", label: "Elder Care" },
  { value: "General / Post-surgical Care", label: "General / Post-surgical Care" },
  { value: "Maternity Care", label: "Maternity Care" },
  { value: "Clinical Care (Registered Nurse)", label: "Clinical Care (Registered Nurse)" },
  { value: "Not sure yet", label: "Not sure yet" },
];

type Status = "idle" | "submitting" | "sent";

function ContactPage() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    const nextErrors: Record<string, string> = {};
    if (String(data.name ?? "").trim().length < 2)
      nextErrors.name = "Please enter your full name.";
    if (String(data.phone ?? "").trim().length < 7)
      nextErrors.phone = "Please enter a reachable phone number.";
    const email = String(data.email ?? "").trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      nextErrors.email = "That email address doesn't look right.";
    if (!data.careType) nextErrors.careType = "Please choose a type of care.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("submitting");

    // Call the server function invisibly
    const result = await sendContactEmail({
      data: {
        name: String(data.name).trim(),
        phone: String(data.phone).trim(),
        email: email,
        careType: String(data.careType),
        startDate: String(data.startDate ?? ""),
        message: String(data.message ?? "").trim(),
      },
    });

    if (result.success) {
      setStatus("sent");
      form.reset();
    } else {
      setStatus("idle");
      setErrors({ form: "Something went wrong sending your message. Please try again." });
    }
  }

  const field =
    "mt-1.5 w-full rounded-lg border border-input bg-background px-4 py-3 text-sm outline-none focus:border-navy focus:ring-2 focus:ring-navy/20 disabled:opacity-50";
  const label = "text-sm font-semibold text-navy";

  return (
    <>
      <section className="bg-navy text-primary-foreground">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <h1 className="font-display text-4xl font-bold md:text-5xl">Contact Us</h1>
          <span className="mt-4 block h-1 w-14 rounded-full bg-gold" aria-hidden />
          <p className="mt-6 max-w-2xl text-primary-foreground/75">
            Let our family take care of yours. Reach out today to schedule your free
            care assessment — speak directly with {site.coordinator}, our care
            coordinator.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <h2 className="font-display text-2xl font-bold text-navy-deep">
            Talk to us right now
          </h2>
          <ul className="mt-6 space-y-3">
            <li>
              <a
                href={site.phoneHref}
                className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 transition-colors hover:border-navy"
              >
                <Phone className="size-5 text-ember" aria-hidden />
                <span>
                  <span className="block text-sm font-bold text-navy">Call</span>
                  <span className="text-sm text-muted-foreground">{site.phone}</span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={site.whatsappHref}
                className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 transition-colors hover:border-navy"
              >
                <MessageCircle className="size-5 text-leaf" aria-hidden />
                <span>
                  <span className="block text-sm font-bold text-navy">WhatsApp</span>
                  <span className="text-sm text-muted-foreground">
                    Chat with our coordinator
                  </span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={site.emailHref}
                className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 transition-colors hover:border-navy"
              >
                <Mail className="size-5 text-sky" aria-hidden />
                <span>
                  <span className="block text-sm font-bold text-navy">Email</span>
                  <span className="text-sm text-muted-foreground">{site.email}</span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={site.instagramHref}
                className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 transition-colors hover:border-navy"
              >
                <Instagram className="size-5 text-ember" aria-hidden />
                <span>
                  <span className="block text-sm font-bold text-navy">Instagram</span>
                  <span className="text-sm text-muted-foreground">
                    {site.instagram}
                  </span>
                </span>
              </a>
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-border bg-sand p-7 md:p-9">
          <h2 className="font-display text-2xl font-bold text-navy-deep">
            Request a free care assessment
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Tell us a little about your situation and we'll call you back.
          </p>

          {site.googleFormEmbedUrl ? (
            <iframe
              src={site.googleFormEmbedUrl}
              title="Reliance Homecare enquiry form"
              className="mt-6 h-[900px] w-full rounded-xl border border-border bg-card"
              loading="lazy"
            />
          ) : status === "sent" ? (
            <div className="mt-8 flex items-start gap-4 rounded-xl border border-leaf/40 bg-card p-6">
              <CheckCircle2 className="mt-0.5 size-6 shrink-0 text-leaf" aria-hidden />
              <div>
                <p className="font-bold text-navy">Your request has been sent</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Our care coordinator will receive your details instantly and will be in touch with you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-4 text-sm font-bold text-navy underline underline-offset-4"
                >
                  Send another request
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
              <div>
                <label className={label} htmlFor="name">
                  Full name
                </label>
                <input
                  id="name"
                  name="name"
                  disabled={status === "submitting"}
                  className={field}
                  autoComplete="name"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-destructive">{errors.name}</p>
                )}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={label} htmlFor="phone">
                    Phone number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    disabled={status === "submitting"}
                    className={field}
                    autoComplete="tel"
                    placeholder="07xx xxx xxx"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-destructive">{errors.phone}</p>
                  )}
                </div>
                <div>
                  <label className={label} htmlFor="email">
                    Email <span className="font-normal text-muted-foreground">(optional)</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    disabled={status === "submitting"}
                    className={field}
                    autoComplete="email"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-destructive">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={label} htmlFor="careType">
                    Type of care
                  </label>
                  <select
                    id="careType"
                    name="careType"
                    defaultValue=""
                    disabled={status === "submitting"}
                    className={field}
                  >
                    <option value="" disabled>
                      Select…
                    </option>
                    {careTypes.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                  {errors.careType && (
                    <p className="mt-1 text-xs text-destructive">{errors.careType}</p>
                  )}
                </div>
                <div>
                  <label className={label} htmlFor="startDate">
                    Preferred start{" "}
                    <span className="font-normal text-muted-foreground">(optional)</span>
                  </label>
                  <input
                    id="startDate"
                    name="startDate"
                    type="date"
                    disabled={status === "submitting"}
                    className={field}
                  />
                </div>
              </div>

              <div>
                <label className={label} htmlFor="message">
                  How can we help?
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  disabled={status === "submitting"}
                  className={field}
                />
              </div>

              {errors.form && (
                <p className="text-sm text-destructive">{errors.form}</p>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full rounded-full bg-navy px-7 py-3.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-navy-deep disabled:opacity-75 disabled:cursor-not-allowed"
              >
                {status === "submitting" ? "Sending Request..." : "Request Free Assessment"}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}

