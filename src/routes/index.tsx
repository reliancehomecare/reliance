import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Baby,
  Building2,
  CalendarDays,
  Check,
  Globe,
  HandHeart,
  HeartHandshake,
  House,
  ShieldCheck,
  SlidersHorizontal,
  Star,
  Stethoscope,
  UserRound,
  Users,
} from "lucide-react";
import { CtaBand } from "@/components/cta-band";
import {
  audiences,
  careTeam,
  heroCopy,
  packages,
  site,
  steps,
  testimonials,
  whyChoose,
} from "@/lib/site";

const heroAsset = { url: "/images/hero-caregiver.webp" };
const careImg = { url: "/images/care.webp" };

const title = "Reliance Care and Wellness Agency — Home Care & Wellness in Nairobi";
const description =
  "Compassionate, reliable, and person-centred care and wellness support for individuals and families in Nairobi — elder care, home-based care, postnatal support, nursing and diaspora family care.";

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: site.name,
    slogan: site.tagline,
    description,
    url: site.url,
    telephone: site.phone,
    email: site.email,
    areaServed: site.area,
    sameAs: [site.instagramHref],
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.building}, ${site.address.street}`,
      addressLocality: "Nairobi",
      addressCountry: "KE",
    },
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: jsonLd.map((schema) => ({
      type: "application/ld+json",
      children: JSON.stringify(schema),
    })),
  }),
  component: Home,
});

const audienceIcons = [UserRound, House, Baby, Globe, Building2];
const teamIcons = [HandHeart, HeartHandshake, Stethoscope];
const whyIcons = [BadgeCheck, Users, SlidersHorizontal, HeartHandshake, ShieldCheck, Globe];

function Home() {
  return (
    <>
      {/* 1 — Hero */}
      <section className="bg-sand">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-navy/5 px-4 py-1.5 text-xs font-bold tracking-widest text-navy uppercase">
              <span className="size-1.5 rounded-full bg-leaf" aria-hidden />
              {site.registration} · Parklands, Nairobi
            </span>
            <h1 className="mt-6 font-display text-4xl leading-[1.1] font-bold text-navy-deep md:text-[3.4rem]">
              {heroCopy.headline}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">{heroCopy.subtext}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="rounded-full bg-navy px-7 py-3.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-navy-deep"
              >
                Book a Consultation
              </Link>
              <Link
                to="/services"
                className="rounded-full border-2 border-navy px-7 py-3.5 text-sm font-bold text-navy transition-colors hover:bg-navy hover:text-primary-foreground"
              >
                Explore Our Services
              </Link>
            </div>
          </div>

          <div className="relative">
            <div
              className="absolute -top-4 -right-4 hidden size-24 rounded-full bg-gold lg:block"
              aria-hidden
            />
            <img
              src={heroAsset.url}
              alt="A Reliance caregiver comforting a smiling elderly client at home"
              width={1024}
              height={683}
              className="relative w-full rounded-2xl object-cover shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* 2 — Who we support */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="rule-gold font-display text-3xl font-bold text-navy-deep md:text-4xl">
          Who We Support
        </h2>
        <p className="mt-6 max-w-2xl text-muted-foreground">
          From everyday home support to specialised care coordination, we walk alongside
          individuals and families at every stage of life.
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {audiences.map((a, i) => {
            const Icon = audienceIcons[i] ?? Users;
            return (
              <Link
                key={a.title}
                to={a.to}
                hash={a.hash}
                className="group flex flex-col rounded-xl border border-border bg-card p-6 transition-shadow hover:shadow-md"
              >
                <span className="grid size-11 place-items-center rounded-full bg-navy/5">
                  <Icon className="size-5 text-ember" aria-hidden />
                </span>
                <h3 className="mt-4 font-display text-lg leading-snug font-bold text-navy">
                  {a.title}
                </h3>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{a.body}</p>
                <ArrowRight
                  className="mt-4 size-4 text-navy transition-transform group-hover:translate-x-1"
                  aria-hidden
                />
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3 — Services & packages */}
      <section className="bg-muted">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="rule-gold font-display text-3xl font-bold text-navy-deep md:text-4xl">
            Our Services &amp; Packages
          </h2>
          <p className="mt-6 max-w-2xl text-muted-foreground">
            We match the right level of expertise to each situation through three
            distinct tiers of care professionals.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {careTeam.map((t, i) => {
              const Icon = teamIcons[i] ?? HandHeart;
              return (
                <article key={t.title} className="rounded-xl border border-border bg-card p-7">
                  <Icon className="size-7 text-ember" aria-hidden />
                  <h3 className="mt-4 font-display text-xl font-bold text-navy">{t.title}</h3>
                  <p className="mt-1 text-xs font-bold tracking-widest text-leaf uppercase">
                    {t.subtitle}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-6 rounded-2xl bg-navy p-8 text-primary-foreground md:p-10">
            <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <div className="max-w-md">
                <div className="flex items-center gap-3">
                  <CalendarDays className="size-6 text-gold" aria-hidden />
                  <h3 className="font-display text-2xl font-bold">Flexible Care Packages</h3>
                </div>
                <p className="mt-3 text-sm text-primary-foreground/75">
                  Enquiry and assessment first — we recommend the right package and share
                  transparent cost details before any service begins.
                </p>
              </div>
              <ul className="space-y-3">
                {packages.map((p) => (
                  <li key={p.name} className="flex items-center gap-3 text-sm font-semibold">
                    <Check className="size-4 shrink-0 text-gold" aria-hidden />
                    {p.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Link
            to="/services"
            className="mt-8 inline-block text-sm font-bold text-navy underline underline-offset-4 hover:text-ember"
          >
            Explore all services
          </Link>
        </div>
      </section>

      {/* 4 — How it works */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="rule-gold font-display text-3xl font-bold text-navy-deep md:text-4xl">
          How It Works
        </h2>
        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="border-t-4 border-gold pt-5">
              <span className="font-display text-4xl font-bold text-gold">0{i + 1}</span>
              <h3 className="mt-2 font-display text-xl font-bold text-navy">{step.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
        <Link
          to="/contact"
          className="mt-10 inline-block rounded-full bg-navy px-7 py-3.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-navy-deep"
        >
          Book a Consultation
        </Link>
      </section>

      {/* 5 — Why choose Reliance */}
      <section className="bg-navy text-primary-foreground">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="font-display text-3xl font-bold md:text-4xl">Why Choose Reliance</h2>
            <span className="mt-4 block h-1 w-14 rounded-full bg-gold" aria-hidden />
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              {whyChoose.map((w, i) => {
                const Icon = whyIcons[i] ?? ShieldCheck;
                return (
                  <div key={w.title} className="flex gap-4">
                    <Icon className="mt-1 size-6 shrink-0 text-gold" aria-hidden />
                    <div>
                      <h3 className="font-display text-lg font-bold">{w.title}</h3>
                      <p className="mt-1.5 text-sm text-primary-foreground/75">{w.body}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <img
            src={careImg.url}
            alt="A caregiver holding the hand of an elderly client at home"
            width={1200}
            height={900}
            loading="lazy"
            className="h-full w-full rounded-2xl object-cover"
          />
        </div>
      </section>

      {/* 6 — Diaspora highlight */}
      <section className="mx-auto max-w-6xl px-5 pt-20">
        <div className="grid items-center gap-8 rounded-2xl border border-border bg-sand p-8 md:grid-cols-[auto_1fr_auto] md:p-10">
          <span className="grid size-16 place-items-center rounded-full bg-navy">
            <Globe className="size-8 text-gold" aria-hidden />
          </span>
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-ember uppercase">
              Diaspora Family Care
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-navy-deep md:text-3xl">
              Living abroad? We’re your care partner on the ground in Nairobi.
            </h2>
            <p className="mt-3 text-muted-foreground">
              Virtual consultations across time zones, in-person assessments for your loved
              one, and regular updates so you stay informed every step of the way.
            </p>
          </div>
          <Link
            to="/diaspora"
            className="justify-self-start rounded-full bg-navy px-7 py-3.5 text-sm font-bold whitespace-nowrap text-primary-foreground transition-colors hover:bg-navy-deep"
          >
            Diaspora Family Care
          </Link>
        </div>
      </section>

      {/* 7 — Corporate partnerships highlight */}
      <section className="mx-auto max-w-6xl px-5 py-10">
        <div className="grid items-center gap-8 rounded-2xl bg-navy-deep p-8 text-primary-foreground md:grid-cols-[auto_1fr_auto] md:p-10">
          <span className="grid size-16 place-items-center rounded-full bg-gold">
            <Building2 className="size-8 text-navy-deep" aria-hidden />
          </span>
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-gold uppercase">
              Corporate &amp; Institutional Partnerships
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">
              Partnering to strengthen care, employee wellbeing and community health.
            </h2>
            <p className="mt-3 text-primary-foreground/75">
              For employers, hospitals and clinics, insurers and community organisations
              across Nairobi.
            </p>
          </div>
          <Link
            to="/partnerships"
            className="justify-self-start rounded-full bg-gold px-7 py-3.5 text-sm font-bold whitespace-nowrap text-navy-deep transition-colors hover:bg-gold-soft"
          >
            Discuss a Partnership
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="mx-auto max-w-6xl px-5 py-16">
        <span className="text-xs font-bold tracking-[0.2em] text-ember uppercase">
          Testimonials
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold text-navy-deep md:text-4xl">
          Families who trust us
        </h2>
        <span className="mt-4 block h-1 w-14 rounded-full bg-gold" aria-hidden />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.filter((t) => t.featured).map((t) => (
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
        <Link
          to="/testimonials"
          className="mt-8 inline-block text-sm font-bold text-navy underline underline-offset-4 hover:text-ember"
        >
          Read more testimonials
        </Link>
      </section>

      {/* 8 — Final CTA */}
      <CtaBand />
    </>
  );
}
