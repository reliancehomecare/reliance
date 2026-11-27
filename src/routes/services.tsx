import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarDays, CalendarRange, Check, HandHeart, HeartHandshake, Stethoscope, SunMoon } from "lucide-react";
import { CtaBand } from "@/components/cta-band";
import { careTeam, packages, packagesIntro, services } from "@/lib/site";

const title = "Our Services — Elder Care, Home-Based Care, Postnatal & Nursing | Reliance Care and Wellness";
const description =
  "Elder and senior citizens support, home-based care, postnatal and family support, respite and companion care, nursing and clinical care, rehabilitation referrals, and flexible day/night, weekly and monthly care packages in Nairobi.";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

const images: Record<string, string | undefined> = {
  "elder-care": "/images/care.webp",
  "home-based-care": "/images/hero-caregiver.webp",
  "postnatal-family-support": "/images/muslim_mother.webp",
  "respite-companion-care": "/images/community-activity.webp",
  "nursing-clinical-care": "/images/physio.webp",
};

const teamIcons = [HandHeart, HeartHandshake, Stethoscope];
const packageIcons = [SunMoon, CalendarRange, CalendarDays];

function ServicesPage() {
  const categories = services.filter((s) => s.slug !== "packages");

  return (
    <>
      <section className="bg-navy text-primary-foreground">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <h1 className="font-display text-4xl font-bold md:text-5xl">Our Services</h1>
          <span className="mt-4 block h-1 w-14 rounded-full bg-gold" aria-hidden />
          <p className="mt-6 max-w-2xl text-primary-foreground/80">
            Comprehensive life-course care and wellness support — from elder care and
            everyday home support to postnatal care, recovery support, respite services
            and professional home nursing.
          </p>
          <nav className="mt-8 flex flex-wrap gap-2" aria-label="Services on this page">
            {services.map((s) => (
              <Link
                key={s.slug}
                to="/services"
                hash={s.slug}
                className="rounded-full border border-primary-foreground/25 px-4 py-2 text-xs font-semibold text-primary-foreground/90 transition-colors hover:bg-primary-foreground hover:text-navy"
              >
                {s.title}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      {/* Staffing tiers */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="rule-gold font-display text-3xl font-bold text-navy-deep md:text-4xl">
          Our Care Team
        </h2>
        <p className="mt-6 max-w-2xl text-muted-foreground">
          We match the right level of expertise to each situation through three distinct
          tiers of care professionals.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {careTeam.map((t, i) => {
            const Icon = teamIcons[i] ?? HandHeart;
            return (
              <article key={t.title} className="flex flex-col rounded-xl border border-border bg-card p-7">
                <Icon className="size-7 text-ember" aria-hidden />
                <p className="mt-4 text-xs font-bold tracking-widest text-leaf uppercase">
                  {t.subtitle}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-navy">{t.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t.body}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Service categories */}
      <section className="bg-sand">
        <div className="mx-auto max-w-6xl space-y-16 px-5 py-20">
          {categories.map((s, i) => {
            const img = images[s.slug];
            return (
              <article
                key={s.slug}
                id={s.slug}
                className="grid scroll-mt-28 items-center gap-10 md:grid-cols-2"
              >
                <div className={i % 2 === 1 ? "md:order-2" : undefined}>
                  <h2 className="font-display text-3xl font-bold text-navy-deep">{s.title}</h2>
                  <span className="mt-3 block h-1 w-10 rounded-full bg-ember" aria-hidden />
                  <p className="mt-5 text-muted-foreground">{s.summary}</p>
                  <ul className="mt-6 space-y-3">
                    {s.details.map((d) => (
                      <li key={d} className="flex items-start gap-3 text-sm text-navy">
                        <Check className="mt-0.5 size-4 shrink-0 text-leaf" aria-hidden />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
                {img ? (
                  <img
                    src={img}
                    alt={`${s.title} with Reliance Care and Wellness`}
                    width={1200}
                    height={900}
                    loading="lazy"
                    className="aspect-[4/3] w-full rounded-2xl object-cover"
                  />
                ) : (
                  <div className="rounded-2xl bg-card p-10">
                    <p className="font-display text-2xl leading-snug text-navy">
                      We coordinate trusted external professional referrals alongside our
                      direct home care team.
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* Packages */}
      <section id="packages" className="scroll-mt-24 bg-navy text-primary-foreground">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <p className="text-xs font-bold tracking-[0.2em] text-gold uppercase">
            Enquiry &amp; assessment first
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
            Flexible Care Packages
          </h2>
          <span className="mt-4 block h-1 w-14 rounded-full bg-gold" aria-hidden />
          <p className="mt-6 max-w-2xl text-primary-foreground/80">{packagesIntro}</p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {packages.map((p, i) => {
              const Icon = packageIcons[i] ?? CalendarDays;
              return (
                <article
                  key={p.name}
                  className="flex flex-col rounded-2xl bg-primary-foreground p-7 text-navy"
                >
                  <Icon className="size-7 text-ember" aria-hidden />
                  <h3 className="mt-4 font-display text-xl font-bold">{p.name}</h3>
                  <p className="mt-3 flex-1 text-sm text-muted-foreground">{p.body}</p>
                  <Link
                    to="/contact"
                    className="mt-6 self-start rounded-full border-2 border-navy px-5 py-2.5 text-sm font-bold text-navy transition-colors hover:bg-navy hover:text-primary-foreground"
                  >
                    Enquire about this package
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand
        title="Not sure which service fits?"
        body="Book a consultation and we’ll recommend the right care professional and package for your family."
      />
    </>
  );
}
