import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Phone, Mail, Instagram, MessageCircle, CheckCircle2 } from "lucide-react";
import { site } from "@/lib/site";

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

const careTypes = [
  { value: "Elder Care", label: "Elder Care" },
  { value: "General / Post-surgical Care", label: "General / Post-surgical Care" },
  { value: "Maternity Care", label: "Maternity Care" },
  { value: "Clinical Care (Registered Nurse)", label: "Clinical Care (Registered Nurse)" },
  { value: "Not sure yet", label: "Not sure yet" },
];

type Status = "idle" | "sent";

function ContactPage() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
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

    const message = [
      `Hello ${site.name}, I'd like to request a free care assessment.`,
      `Name: ${String(data.name).trim()}`,
      `Phone: ${String(data.phone).trim()}`,
      email ? `Email: ${email}` : null,
      `Type of care: ${String(data.careType)}`,
      data.startDate ? `Preferred start: ${String(data.startDate)}` : null,
      String(data.message ?? "").trim() ? `Details: ${String(data.message).trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setStatus("sent");
    form.reset();
  }


  const field =
    "mt-1.5 w-full rounded-lg border border-input bg-background px-4 py-3 text-sm outline-none focus:border-navy focus:ring-2 focus:ring-navy/20";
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
                <p className="font-bold text-navy">Your message is ready in WhatsApp</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Press send there and our care coordinator will be in touch shortly.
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
                <input id="name" name="name" className={field} autoComplete="name" />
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
                  <input id="startDate" name="startDate" type="date" className={field} />
                </div>
              </div>

              <div>
                <label className={label} htmlFor="message">
                  How can we help?
                </label>
                <textarea id="message" name="message" rows={4} className={field} />
              </div>

              {errors.form && (
                <p className="text-sm text-destructive">{errors.form}</p>
              )}

              <button
                type="submit"
                className="w-full rounded-full bg-navy px-7 py-3.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-navy-deep"
              >
                Request Free Assessment
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
