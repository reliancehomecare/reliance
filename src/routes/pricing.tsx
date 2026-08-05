import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { CtaBand } from "@/components/cta-band";
import { RequestPackageButton } from "@/components/request-package-dialog";
import { packages, specialized } from "@/lib/site";

const title = "Care Packages & Pricing — Reliance Homecare Nairobi";
const description =
  "Silver Day KSH 1,500, Silver Night KSH 1,500, Golden 24-hour live-in care KSH 40,000 per month, and registered nurse clinical care from KSH 4,000 a day.";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/pricing" },
    ],
    links: [{ rel: "canonical", href: "/pricing" }],
  }),
  component: PricingPage,
});

function PricingPage() {
  return (
    <>
      <section className="bg-navy text-primary-foreground">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <h1 className="font-display text-4xl font-bold md:text-5xl">
            Packages & Pricing
          </h1>
          <span className="mt-4 block h-1 w-14 rounded-full bg-gold" aria-hidden />
          <p className="mt-6 max-w-2xl text-primary-foreground/75">
            Clear rates, no hidden fees. Clinical nutrition — dietary planning and
            custom meal preparation — is included in every package at no extra cost.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="rule-gold font-display text-3xl font-bold text-navy-deep">
          Elder Care Packages
        </h2>

        <div className="mt-10 grid items-start gap-6 lg:grid-cols-3">
          {packages.map((p) => (
            <article
              key={p.name}
              className={
                p.featured
                  ? "rounded-2xl bg-navy p-8 text-primary-foreground shadow-xl lg:-mt-4 lg:pb-12"
                  : "rounded-2xl border border-border bg-card p-8"
              }
            >
              <span
                className={`text-xs font-bold tracking-widest uppercase ${
                  p.featured ? "text-gold" : "text-ember"
                }`}
              >
                {p.badge}
              </span>
              <h3
                className={`mt-2 font-display text-2xl font-bold ${
                  p.featured ? "" : "text-navy"
                }`}
              >
                {p.name}
              </h3>
              <p
                className={`mt-1 text-sm ${
                  p.featured ? "text-primary-foreground/70" : "text-muted-foreground"
                }`}
              >
                {p.shift}
              </p>

              <p className="mt-6 font-display text-4xl font-bold">
                {p.price}
                <span
                  className={`ml-2 font-sans text-sm font-semibold ${
                    p.featured ? "text-primary-foreground/70" : "text-muted-foreground"
                  }`}
                >
                  {p.unit}
                </span>
              </p>

              <ul className="mt-7 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <Check
                      className={`mt-0.5 size-4 shrink-0 ${
                        p.featured ? "text-gold" : "text-leaf"
                      }`}
                      aria-hidden
                    />
                    <span className={p.featured ? "" : "text-navy"}>{f}</span>
                  </li>
                ))}
              </ul>

              <RequestPackageButton
                packageName={p.name}
                packagePrice={`${p.price} ${p.unit}`}
                className={`mt-8 block w-full rounded-full px-6 py-3 text-center text-sm font-bold transition-colors ${
                  p.featured
                    ? "bg-gold text-navy-deep hover:bg-gold-soft"
                    : "border-2 border-navy text-navy hover:bg-navy hover:text-primary-foreground"
                }`}
              />
            </article>
          ))}
        </div>
      </section>

      <section className="bg-muted">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="rule-gold font-display text-3xl font-bold text-navy-deep">
            Specialized & Maternity Care
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {specialized.map((sp) => (
              <article
                key={sp.name}
                className="rounded-xl border border-border bg-card p-7"
              >
                <span className="text-xs font-bold tracking-widest text-sky uppercase">
                  {sp.badge}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-navy">
                  {sp.name}
                </h3>
                <p className="mt-3 font-display text-2xl font-bold text-navy-deep">
                  {sp.price}{" "}
                  <span className="font-sans text-sm font-semibold text-muted-foreground">
                    {sp.unit}
                  </span>
                </p>
                <p className="mt-4 text-sm text-muted-foreground">{sp.description}</p>
                <RequestPackageButton
                  packageName={sp.name}
                  packagePrice={`${sp.price} ${sp.unit}`}
                  className="mt-6 w-full rounded-full border-2 border-navy px-6 py-2.5 text-center text-sm font-bold text-navy transition-colors hover:bg-navy hover:text-primary-foreground"
                />
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Every package starts with a free assessment"
        body="We only recommend a package after understanding the medical and emotional needs at home."
      />
    </>
  );
}
