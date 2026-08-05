import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, HeartHandshake, Clock, Check, Star, ChevronDown } from "lucide-react";
const heroAsset = { url: "/images/hero-caregiver.webp" };
const clinicalImg = { url: "/images/care.webp" };
import { CtaBand } from "@/components/cta-band";
import { services, steps, site, stats, values, testimonials, faqs } from "@/lib/site";

const title = "Reliance Homecare — Home Nursing & Elder Care in Nairobi";
const description =
  "Vetted, empathetic nurses providing elder care, maternity support and clinical care at home in Nairobi. Book a free care assessment today.";

const navLinks = [
  { name: "Our Services", url: "/services" },
  { name: "Care Packages", url: "/pricing" },
  { name: "About Us", url: "/about" },
  { name: "Testimonials", url: "/testimonials" },
  { name: "FAQs", url: "/faq" },
  { name: "Contact Us", url: "/contact" },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: site.name,
    slogan: site.tagline,
    description,
    telephone: site.phone,
    email: site.email,
    areaServed: site.area,
    sameAs: [site.instagramHref],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Nairobi",
      addressCountry: "KE",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    hasPart: navLinks.map((l) => ({
      "@type": "SiteNavigationElement",
      name: l.name,
      url: l.url,
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.slice(0, 5).map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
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
function Home() {
  return (
    <>


      {/* Hero */}
      <section className="bg-sand">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-navy/5 px-4 py-1.5 text-xs font-bold tracking-widest text-navy uppercase">
              <span className="size-1.5 rounded-full bg-leaf" aria-hidden />
              {site.area}
            </span>
            <h1 className="mt-6 font-display text-4xl leading-[1.08] font-bold text-navy-deep md:text-6xl">
              Hospital-level care,
              <br />
              at home.
            </h1>
            <p className="mt-6 max-w-lg text-lg text-muted-foreground">
              Reliance Homecare places rigorously vetted nurses and caregivers in your
              home — for elders, new mothers, and patients recovering from surgery.
            </p>
            <p className="mt-4 font-display text-xl text-navy italic">
              “{site.tagline}”
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="rounded-full bg-navy px-7 py-3.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-navy-deep"
              >
                Book Free Assessment
              </Link>
              <Link
                to="/pricing"
                className="rounded-full border-2 border-navy px-7 py-3.5 text-sm font-bold text-navy transition-colors hover:bg-navy hover:text-primary-foreground"
              >
                View Packages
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
              alt="A Reliance Homecare nurse comforting a smiling elderly client at home"
              width={1024}
              height={683}
              className="relative w-full rounded-2xl object-cover shadow-xl"
            />
            <div className="relative -mt-10 ml-4 inline-flex items-center gap-3 rounded-xl bg-navy px-5 py-4 text-primary-foreground shadow-lg md:ml-8">
              <Clock className="size-6 text-gold" aria-hidden />
              <span className="text-sm font-semibold">
                Replacement caregiver, same day.
                <br />
                <span className="font-normal text-primary-foreground/70">
                  You are never left stranded.
                </span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Services preview */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="rule-gold font-display text-3xl font-bold text-navy-deep md:text-4xl">
          Our Services
        </h2>
        <p className="mt-6 max-w-2xl text-muted-foreground">
          Four core care lines, each staffed by professionals matched to your family's
          clinical and emotional needs.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <article
              key={s.slug}
              className="flex flex-col rounded-xl border border-border bg-card p-6 transition-shadow hover:shadow-md"
            >
              <h3 className="font-display text-xl font-bold text-navy">{s.title}</h3>
              <span className="mt-3 h-1 w-8 rounded-full bg-ember" aria-hidden />
              <p className="mt-4 text-sm text-muted-foreground">{s.summary}</p>
            </article>
          ))}
        </div>

        <Link
          to="/services"
          className="mt-8 inline-block text-sm font-bold text-navy underline underline-offset-4 hover:text-ember"
        >
          Explore all services
        </Link>
      </section>

      {/* Why us */}
      <section className="bg-navy text-primary-foreground">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-bold md:text-4xl">Why Us?</h2>
            <span className="mt-4 block h-1 w-14 rounded-full bg-gold" aria-hidden />

            <div className="mt-10 space-y-10">
              <div className="flex gap-5">
                <ShieldCheck className="mt-1 size-8 shrink-0 text-gold" aria-hidden />
                <div>
                  <h3 className="font-display text-xl font-bold">
                    Unbroken Continuity of Care
                  </h3>
                  <p className="mt-2 text-primary-foreground/75">
                    We understand the deep anxiety when a caregiver suddenly fails to
                    show up. With our deep network of trained professionals, you are
                    never left stranded — if your primary caregiver falls ill, we
                    instantly provide a seamless, fully briefed replacement.
                  </p>
                </div>
              </div>

              <div className="flex gap-5">
                <HeartHandshake className="mt-1 size-8 shrink-0 text-gold" aria-hidden />
                <div>
                  <h3 className="font-display text-xl font-bold">
                    Empathetic, Vetted Professionals
                  </h3>
                  <p className="mt-2 text-primary-foreground/75">
                    We don't just send anyone into your home. Our team undergoes
                    rigorous background checks and clinical training, and we match
                    caregivers on personality, warmth and patience — so they bring true
                    joy and dignity into your home.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <img
            src={clinicalImg.url}
            alt="A caregiver holding the hand of an elderly client at home"
            width={1200}
            height={900}
            loading="lazy"
            className="h-full w-full rounded-2xl object-cover"
          />
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="rule-gold font-display text-3xl font-bold text-navy-deep md:text-4xl">
          How It Works
        </h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title} className="border-t-4 border-gold pt-5">
              <span className="font-display text-4xl font-bold text-gold">
                0{i + 1}
              </span>
              <h3 className="mt-2 font-display text-xl font-bold text-navy">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Pricing teaser */}
      <section className="bg-muted">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-bold text-navy-deep md:text-4xl">
              Transparent packages, no hidden fees
            </h2>
            <p className="mt-4 text-muted-foreground">
              From day shifts at KSH 1,500 to full 24-hour live-in care at KSH 40,000 a
              month. Clinical nutrition and custom meal preparation are included in
              every package at no extra cost.
            </p>
            <Link
              to="/pricing"
              className="mt-6 inline-block rounded-full bg-navy px-7 py-3.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-navy-deep"
            >
              See full pricing
            </Link>
          </div>
          <ul className="space-y-3 rounded-2xl border border-border bg-card p-7">
            {[
              "Silver Day — KSH 1,500 / day",
              "Silver Night — KSH 1,500 / night",
              "Golden 24-hour live-in — KSH 40,000 / month",
              "Registered Nurse clinical care — KSH 4,000 / day",
            ].map((line) => (
              <li key={line} className="flex items-start gap-3 text-sm text-navy">
                <Check className="mt-0.5 size-4 shrink-0 text-leaf" aria-hidden />
                <span className="font-semibold">{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Values */}
      <section id="values" className="mx-auto max-w-6xl px-5 py-20">
        <span className="text-xs font-bold tracking-[0.2em] text-ember uppercase">
          Our values
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold text-navy-deep md:text-4xl">
          Compassion at the heart of care
        </h2>
        <span className="mt-4 block h-1 w-14 rounded-full bg-gold" aria-hidden />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v) => (
            <div key={v.name} className="rounded-2xl bg-sand p-7">
              <h3 className="font-display text-xl font-bold text-navy">{v.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="bg-navy-deep text-primary-foreground">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="font-display text-4xl font-bold text-gold">{s.value}</p>
              <p className="mt-1 text-sm font-bold">{s.label}</p>
              <p className="mt-2 text-sm text-primary-foreground/70">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="mx-auto max-w-6xl px-5 py-20">
        <span className="text-xs font-bold tracking-[0.2em] text-ember uppercase">
          Testimonials
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold text-navy-deep md:text-4xl">
          Families who trust us
        </h2>
        <span className="mt-4 block h-1 w-14 rounded-full bg-gold" aria-hidden />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex h-full flex-col rounded-2xl border border-border bg-card p-7"
            >
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-full bg-navy text-sm font-bold text-primary-foreground">
                  {t.initials}
                </span>
                <figcaption className="font-display text-lg font-bold text-navy">
                  {t.name}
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

      {/* FAQ */}
      <section id="faqs" className="bg-muted">
        <div className="mx-auto max-w-3xl px-5 py-20">
          <span className="text-xs font-bold tracking-[0.2em] text-ember uppercase">
            FAQs
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-navy-deep md:text-4xl">
            Questions families ask us
          </h2>
          <span className="mt-4 block h-1 w-14 rounded-full bg-gold" aria-hidden />
          <div className="mt-10 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
            {faqs.slice(0, 5).map((f, i) => (
              <details key={f.q} className="group p-6" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-display text-lg font-bold text-navy">
                  {f.q}
                  <ChevronDown
                    className="mt-1 size-5 shrink-0 text-gold transition-transform group-open:rotate-180"
                    aria-hidden
                  />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
          <Link
            to="/faq"
            className="mt-8 inline-block text-sm font-bold text-navy underline underline-offset-4 hover:text-ember"
          >
            See all FAQs
          </Link>
        </div>
      </section>

      <CtaBand />

    </>
  );
}
