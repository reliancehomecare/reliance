import { createFileRoute } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { CtaBand } from "@/components/cta-band";
import { faqs } from "@/lib/site";

const title = "FAQs — Reliance Care and Wellness Agency, Nairobi";
const description =
  "Answers about getting started, our care team, day and night shifts, weekly and monthly packages, costs, diaspora family care and the areas we serve in Nairobi.";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/faq" },
    ],
    links: [{ rel: "canonical", href: "/faq" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <>
      <section className="bg-navy text-primary-foreground">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <span className="text-xs font-bold tracking-[0.2em] text-gold uppercase">
            Frequently asked questions
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold md:text-5xl">
            Questions families ask us
          </h1>
          <span className="mt-4 block h-1 w-14 rounded-full bg-gold" aria-hidden />
          <p className="mt-6 max-w-2xl text-primary-foreground/75">
            Everything you need to know before care begins. If your question isn't here,
            call us — we answer honestly and without pressure.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-20">
        <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
          {faqs.map((f, i) => (
            <details key={f.q} className="group p-6" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-display text-lg font-bold text-navy">
                {f.q}
                <ChevronDown
                  className="mt-1 size-5 shrink-0 text-gold transition-transform group-open:rotate-180"
                  aria-hidden
                />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <CtaBand
        title="Still have a question?"
        body="Speak to our care coordinator directly — no cost, no obligation."
      />
    </>
  );
}
