import { createFileRoute, Link } from "@tanstack/react-router";
import { Briefcase, Hospital, ShieldPlus, Users } from "lucide-react";
import { CtaBand } from "@/components/cta-band";
import { partnerships } from "@/lib/site";

const title =
  "Corporate & Institutional Partnerships | Reliance Care and Wellness Agency, Nairobi";
const description =
  "Reliance Care and Wellness Agency partners with employers, hospitals and clinics, insurers and community organisations across Nairobi to deliver reliable care and wellness solutions.";

export const Route = createFileRoute("/partnerships")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/partnerships" },
    ],
    links: [{ rel: "canonical", href: "/partnerships" }],
  }),
  component: PartnershipsPage,
});

const icons = [Briefcase, Hospital, ShieldPlus, Users];

function PartnershipsPage() {
  return (
    <>
      <section className="bg-navy-deep text-primary-foreground">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-xs font-bold tracking-[0.2em] text-gold uppercase">
            Corporate &amp; Institutional Partnerships
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-4xl leading-tight font-bold md:text-5xl">
            {partnerships.headline}
          </h1>
          <span className="mt-4 block h-1 w-14 rounded-full bg-gold" aria-hidden />
          <p className="mt-6 max-w-2xl text-primary-foreground/80">{partnerships.intro}</p>
          <Link
            to="/contact"
            className="mt-8 inline-block rounded-full bg-gold px-7 py-3.5 text-sm font-bold text-navy-deep transition-colors hover:bg-gold-soft"
          >
            Discuss a Partnership
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="rule-gold font-display text-3xl font-bold text-navy-deep md:text-4xl">
          Who We Partner With
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {partnerships.groups.map((g, i) => {
            const Icon = icons[i] ?? Users;
            return (
              <article key={g.title} className="rounded-xl border border-border bg-card p-7">
                <span className="grid size-12 place-items-center rounded-full bg-navy">
                  <Icon className="size-6 text-gold" aria-hidden />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-navy">{g.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{g.body}</p>
              </article>
            );
          })}
        </div>
      </section>

      <CtaBand
        title="Let’s build a partnership"
        body="Tell us about your organisation and the people you support, and we’ll explore how we can work together."
        buttonLabel="Discuss a Partnership"
      />
    </>
  );
}
