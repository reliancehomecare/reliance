import { createFileRoute } from "@tanstack/react-router";
import { Star } from "lucide-react";
import { CtaBand } from "@/components/cta-band";
import { testimonials, stats } from "@/lib/site";

const title = "Testimonials — Families Who Trust Reliance Care and Wellness";
const description =
  "Read what Nairobi families say about Reliance Care and Wellness caregivers and nurses — warmth, professionalism and daily updates families rely on.";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/testimonials" },
    ],
    links: [{ rel: "canonical", href: "/testimonials" }],
  }),
  component: TestimonialsPage,
});

function TestimonialsPage() {
  return (
    <>
      <section className="bg-navy text-primary-foreground">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <span className="text-xs font-bold tracking-[0.2em] text-gold uppercase">
            Testimonials
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold md:text-5xl">
            Families who trust us
          </h1>
          <span className="mt-4 block h-1 w-14 rounded-full bg-gold" aria-hidden />
          <p className="mt-6 max-w-2xl text-primary-foreground/75">
            The families we serve are the truest measure of our work.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex h-full flex-col rounded-2xl border border-border bg-card p-7"
            >
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-full bg-navy text-sm font-bold text-primary-foreground">
                  {t.initials}
                </span>
                <figcaption>
                  <span className="block font-display text-lg leading-tight font-bold text-navy">
                    {t.name}
                  </span>
                  {t.service && (
                    <span className="mt-0.5 block text-xs font-semibold text-muted-foreground">
                      {t.service}
                    </span>
                  )}
                </figcaption>
              </div>
              <div className="mt-4 flex gap-0.5" aria-label="Five out of five stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-gold text-gold" aria-hidden />
                ))}
              </div>
              <blockquote className="mt-4 text-sm leading-relaxed text-muted-foreground">
                “{t.quote}”
              </blockquote>
            </figure>
          ))}
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl bg-sand p-7">
              <p className="font-display text-4xl font-bold text-navy-deep">{s.value}</p>
              <p className="mt-1 text-sm font-bold text-ember">{s.label}</p>
              <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
