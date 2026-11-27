import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Phone, Mail, Instagram, MessageCircle, CheckCircle2, MapPin } from "lucide-react";
import { site } from "@/lib/site";
import { createServerFn } from "@tanstack/react-start";
import { Resend } from "resend";

const title = "Contact Us — Book a Consultation | Reliance Care and Wellness Agency";
const description =
  "Book a consultation with Reliance Care and Wellness Agency. Call or WhatsApp +254 725 475 443, or visit us at Westpark Suites, First Floor, Ojijo Road, Parklands, Nairobi.";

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
  "Elder / Senior Care",
  "Postnatal",
  "Home Care",
  "Nursing Assistant",
  "Registered Nurse",
  "Respite",
  "Referral",
  "Other enquiry (partnership, training)",
];

const supportFor = [
  "Myself",
  "A parent or elderly relative",
  "A spouse or partner",
  "A mother and newborn",
  "Another family member",
  "Employees or clients (organisation)",
  "Other",
];

const packageOptions = ["Day Shift", "Night Shift", "Weekly", "Monthly", "Unsure"];

const contactMethods = ["Phone call", "WhatsApp", "Email"];

const confirmationMessage =
  "Thank you for contacting Reliance Care and Wellness Agency. Your consultation request has been received. A member of our team will contact you shortly to discuss your needs and arrange the next steps.";

type Enquiry = {
  name: string;
  phone: string;
  email: string;
  location: string;
  supportFor: string;
  careType: string;
  preferredPackage: string;
  message: string;
  preferredDateTime: string;
  contactMethod: string;
  consent: boolean;
};

const clip = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);

// --- SERVER FUNCTION ---
// Runs only on the Cloudflare server; RESEND_API_KEY comes from the Cloudflare
// project settings and is never sent to the browser.
const sendContactEmail = createServerFn({ method: "POST" })
  .validator((data: Enquiry) => ({
    name: clip(data.name, 120),
    phone: clip(data.phone, 40),
    email: clip(data.email, 160),
    location: clip(data.location, 160),
    supportFor: clip(data.supportFor, 80),
    careType: clip(data.careType, 80),
    preferredPackage: clip(data.preferredPackage, 40),
    message: clip(data.message, 3000),
    preferredDateTime: clip(data.preferredDateTime, 40),
    contactMethod: clip(data.contactMethod, 40),
    consent: Boolean(data.consent),
  }))
  .handler(async ({ data }) => {
    if (!data.name || !data.phone || !data.consent) {
      return { success: false, error: "Missing required details" };
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    const textBody = [
      `New consultation request from ${data.name}`,
      ``,
      `Full name: ${data.name}`,
      `Telephone: ${data.phone}`,
      data.email ? `Email: ${data.email}` : null,
      `Current location: ${data.location}`,
      `Who requires support: ${data.supportFor}`,
      `Type of care: ${data.careType}`,
      `Preferred package: ${data.preferredPackage}`,
      data.preferredDateTime ? `Preferred date/time: ${data.preferredDateTime}` : null,
      `Preferred contact method: ${data.contactMethod}`,
      ``,
      `Brief description:`,
      data.message || "(none given)",
      ``,
      `Consent to be contacted: Yes`,
    ]
      .filter((line) => line !== null)
      .join("\n");

    try {
      const { error } = await resend.emails.send({
        from: site.formSender,
        to: site.formRecipient,
        replyTo: data.email || undefined,
        subject: `New Consultation Request: ${data.name}`,
        text: textBody,
      });
      if (error) {
        console.error("Resend error:", error);
        return { success: false, error: "Failed to send email" };
      }
      return { success: true };
    } catch (error) {
      console.error("Resend error:", error);
      return { success: false, error: "Failed to send email" };
    }
  });

type Status = "idle" | "submitting" | "sent";

function ContactPage() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const form = event.currentTarget;
    const fd = new FormData(form);
    const get = (k: string) => String(fd.get(k) ?? "").trim();

    const nextErrors: Record<string, string> = {};
    if (get("name").length < 2) nextErrors.name = "Please enter your full name.";
    if (get("phone").length < 7) nextErrors.phone = "Please enter a reachable telephone number.";
    const email = get("email");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      nextErrors.email = "That email address doesn't look right.";
    if (get("location").length < 2) nextErrors.location = "Please tell us where you are located.";
    if (!get("supportFor")) nextErrors.supportFor = "Please choose who requires support.";
    if (!get("careType")) nextErrors.careType = "Please choose a type of care.";
    if (!get("preferredPackage")) nextErrors.preferredPackage = "Please choose a package, or Unsure.";
    if (!get("contactMethod")) nextErrors.contactMethod = "Please choose how we should contact you.";
    if (!fd.get("consent")) nextErrors.consent = "Please give consent so we can contact you.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    // Honeypot: real visitors never fill this hidden field.
    if (get("company")) {
      setStatus("sent");
      form.reset();
      return;
    }

    setStatus("submitting");

    try {
      const result = await sendContactEmail({
        data: {
          name: get("name"),
          phone: get("phone"),
          email,
          location: get("location"),
          supportFor: get("supportFor"),
          careType: get("careType"),
          preferredPackage: get("preferredPackage"),
          message: get("message"),
          preferredDateTime: get("preferredDateTime"),
          contactMethod: get("contactMethod"),
          consent: true,
        },
      });

      if (result.success) {
        setStatus("sent");
        form.reset();
        return;
      }
    } catch (error) {
      console.error(error);
    }

    setStatus("idle");
    setErrors({
      form: `Something went wrong sending your request. Please try again, or call/WhatsApp us on ${site.phone}.`,
    });
  }

  const field =
    "mt-1.5 w-full rounded-lg border border-input bg-background px-4 py-3 text-sm outline-none focus:border-navy focus:ring-2 focus:ring-navy/20 disabled:opacity-50";
  const label = "text-sm font-semibold text-navy";
  const optional = <span className="font-normal text-muted-foreground">(optional)</span>;
  const err = (k: string) =>
    errors[k] ? <p className="mt-1 text-xs text-destructive">{errors[k]}</p> : null;
  const busy = status === "submitting";

  return (
    <>
      <section className="bg-navy text-primary-foreground">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <h1 className="font-display text-4xl font-bold md:text-5xl">Contact Us</h1>
          <span className="mt-4 block h-1 w-14 rounded-full bg-gold" aria-hidden />
          <p className="mt-6 max-w-2xl text-primary-foreground/80">
            Let’s talk about the care you need. Book a consultation and a member of our
            team will get in touch to understand your needs and explore the right support.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <h2 className="font-display text-2xl font-bold text-navy-deep">Talk to us</h2>
          <ul className="mt-6 space-y-3">
            <li>
              <a
                href={site.phoneHref}
                className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 transition-colors hover:border-navy"
              >
                <Phone className="size-5 text-ember" aria-hidden />
                <span>
                  <span className="block text-sm font-bold text-navy">Telephone</span>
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
                  <span className="text-sm text-muted-foreground">{site.phone}</span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={site.emailHref}
                className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 transition-colors hover:border-navy"
              >
                <Mail className="size-5 text-sky" aria-hidden />
                <span className="min-w-0">
                  <span className="block text-sm font-bold text-navy">Email</span>
                  <span className="text-sm break-all text-muted-foreground">{site.email}</span>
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
                  <span className="text-sm text-muted-foreground">{site.instagram}</span>
                </span>
              </a>
            </li>
          </ul>

          <h2 className="mt-10 font-display text-2xl font-bold text-navy-deep">Visit us</h2>
          <a
            href={site.mapHref}
            target="_blank"
            rel="noreferrer"
            className="mt-4 flex items-start gap-3 text-sm text-navy hover:text-ember"
          >
            <MapPin className="mt-0.5 size-5 shrink-0 text-ember" aria-hidden />
            <span>
              <span className="font-bold">{site.address.building}</span>
              <br />
              {site.address.street}, {site.address.city}
            </span>
          </a>
          <iframe
            src={site.mapEmbedUrl}
            title="Map showing Reliance Care and Wellness Agency at Westpark Suites, Parklands, Nairobi"
            className="mt-5 h-72 w-full rounded-xl border border-border"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="rounded-2xl border border-border bg-sand p-7 md:p-9">
          <h2 className="font-display text-2xl font-bold text-navy-deep">Book a consultation</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Enquiry and assessment first — tell us a little about your situation and we’ll
            get back to you.
          </p>

          {site.googleFormEmbedUrl ? (
            <iframe
              src={site.googleFormEmbedUrl}
              title="Reliance Care and Wellness consultation form"
              className="mt-6 h-[900px] w-full rounded-xl border border-border bg-card"
              loading="lazy"
            />
          ) : status === "sent" ? (
            <div
              className="mt-8 flex items-start gap-4 rounded-xl border border-leaf/40 bg-card p-6"
              role="status"
            >
              <CheckCircle2 className="mt-0.5 size-6 shrink-0 text-leaf" aria-hidden />
              <div>
                <p className="font-bold text-navy">Request received</p>
                <p className="mt-1 text-sm text-muted-foreground">{confirmationMessage}</p>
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
              <div className="hidden" aria-hidden>
                <label htmlFor="company">Company</label>
                <input id="company" name="company" tabIndex={-1} autoComplete="off" />
              </div>

              <div>
                <label className={label} htmlFor="name">
                  Full name
                </label>
                <input id="name" name="name" disabled={busy} className={field} autoComplete="name" />
                {err("name")}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={label} htmlFor="phone">
                    Telephone number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    disabled={busy}
                    className={field}
                    autoComplete="tel"
                    placeholder="07xx xxx xxx"
                  />
                  {err("phone")}
                </div>
                <div>
                  <label className={label} htmlFor="email">
                    Email {optional}
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    disabled={busy}
                    className={field}
                    autoComplete="email"
                  />
                  {err("email")}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={label} htmlFor="location">
                    Current location
                  </label>
                  <input
                    id="location"
                    name="location"
                    disabled={busy}
                    className={field}
                    placeholder="e.g. Parklands, Nairobi or London, UK"
                  />
                  {err("location")}
                </div>
                <div>
                  <label className={label} htmlFor="supportFor">
                    Who requires support?
                  </label>
                  <select id="supportFor" name="supportFor" defaultValue="" disabled={busy} className={field}>
                    <option value="" disabled>
                      Select…
                    </option>
                    {supportFor.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                  {err("supportFor")}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={label} htmlFor="careType">
                    Type of care
                  </label>
                  <select id="careType" name="careType" defaultValue="" disabled={busy} className={field}>
                    <option value="" disabled>
                      Select…
                    </option>
                    {careTypes.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                  {err("careType")}
                </div>
                <div>
                  <label className={label} htmlFor="preferredPackage">
                    Preferred package
                  </label>
                  <select
                    id="preferredPackage"
                    name="preferredPackage"
                    defaultValue=""
                    disabled={busy}
                    className={field}
                  >
                    <option value="" disabled>
                      Select…
                    </option>
                    {packageOptions.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                  {err("preferredPackage")}
                </div>
              </div>

              <div>
                <label className={label} htmlFor="message">
                  Brief description {optional}
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  disabled={busy}
                  className={field}
                  placeholder="Tell us a little about the person who needs support and their situation."
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={label} htmlFor="preferredDateTime">
                    Preferred date/time {optional}
                  </label>
                  <input
                    id="preferredDateTime"
                    name="preferredDateTime"
                    type="datetime-local"
                    disabled={busy}
                    className={field}
                  />
                </div>
                <fieldset>
                  <legend className={label}>Preferred contact method</legend>
                  <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-2">
                    {contactMethods.map((m) => (
                      <label key={m} className="flex items-center gap-2 text-sm text-navy">
                        <input
                          type="radio"
                          name="contactMethod"
                          value={m}
                          disabled={busy}
                          className="size-4 accent-navy"
                        />
                        {m}
                      </label>
                    ))}
                  </div>
                  {err("contactMethod")}
                </fieldset>
              </div>

              <div>
                <label className="flex items-start gap-3 text-sm text-muted-foreground">
                  <input
                    type="checkbox"
                    name="consent"
                    value="yes"
                    disabled={busy}
                    className="mt-0.5 size-4 shrink-0 accent-navy"
                  />
                  <span>
                    I consent to Reliance Care and Wellness Agency using the details I have
                    provided, including any health information, to contact me about my
                    enquiry, as described in the{" "}
                    <Link
                      to="/privacy-policy"
                      target="_blank"
                      className="font-semibold text-navy underline underline-offset-4"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>
                {err("consent")}
              </div>

              {errors.form && <p className="text-sm text-destructive">{errors.form}</p>}

              <button
                type="submit"
                disabled={busy}
                className="w-full rounded-full bg-navy px-7 py-3.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-navy-deep disabled:cursor-not-allowed disabled:opacity-75"
              >
                {busy ? "Sending request…" : "Book a Consultation"}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
