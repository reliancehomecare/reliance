import { createFileRoute, Link } from "@tanstack/react-router";
import { HandHeart, HeartHandshake, Stethoscope, Target } from "lucide-react";
import { CtaBand } from "@/components/cta-band";
import { careTeam, coreValues, mission, site } from "@/lib/site";

const physioImg = { url: "/images/physio.webp" };
const communityImg = { url: "/images/community-activity.webp" };

const title = "About Us — Reliance Care and Wellness Agency, Parklands, Nairobi";
const description =
  "Reliance Care and Wellness Agency is a fully registered, women-led care and wellness organisation in Parklands, Nairobi, providing compassionate, person-centred support for every stage of life.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const teamIcons = [HandHeart, HeartHandshake, Stethoscope];

function AboutPage() {
  return (
    <>
      <section className="bg-navy text-primary-foreground">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-xs font-bold tracking-[0.2em] text-gold uppercase">About Us</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold md:text-5xl">
            {site.tagline}
          </h1>
          <span className="mt-4 block h-1 w-14 rounded-full bg-gold" aria-hidden />
          <p className="mt-6 max-w-2xl text-primary-foreground/80">
            Reliance Care and Wellness Agency is a fully registered, women-led care and
            wellness organisation based at Westpark Suites in Parklands, Nairobi. We
            provide compassionate, reliable, and person-centred support designed to
            promote dignity, independence, and wellbeing for individuals and families.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-2">
        <img
          src={communityImg.url}
          alt="A Reliance caregiver playing a board game with clients"
          width={720}
          height={481}
          loading="lazy"
          className="w-full rounded-2xl object-cover"
        />
        <div>
          <h2 className="rule-gold font-display text-3xl font-bold text-navy-deep">
            Our Evolution: Growing to Serve Every Stage of Life
          </h2>
          <p className="mt-8 text-muted-foreground">
            Reliance Care and Wellness was built on a strong foundation in elder care,
            supporting senior citizens and their families with patience, respect, and
            dependable companionship. As we worked closely with families across Nairobi
            and in the diaspora, we saw a growing need for trustworthy, holistic support
            beyond senior care alone.
          </p>
          <p className="mt-4 text-muted-foreground">
            Today, while remaining deeply committed to elder and senior citizens who need
            assistance, we have expanded our services to offer comprehensive life-course
            care and wellness support — including postnatal and family care, recovery
            support, respite services, and professional home nursing.
          </p>
        </div>
      </section>

      <section className="bg-sand">
        <div className="mx-auto max-w-4xl px-5 py-16 text-center">
          <Target className="mx-auto size-8 text-ember" aria-hidden />
          <h2 className="mt-4 font-display text-3xl font-bold text-navy-deep">Our Mission</h2>
          <p className="mt-5 font-display text-xl leading-relaxed text-navy md:text-2xl">
            {mission}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 className="rule-gold font-display text-3xl font-bold text-navy-deep">
              Our Care Team &amp; Flexible Approach
            </h2>
            <p className="mt-8 text-muted-foreground">
              Every family has unique needs, and we match the right level of expertise to
              each situation through three distinct tiers of care professionals.
            </p>
            <p className="mt-4 text-muted-foreground">
              Whether a family needs Day or Night shifts, a Weekly respite arrangement, or
              ongoing Monthly care, we begin every relationship with a personal
              consultation and assessment to ensure safe, transparent, and tailored
              support.
            </p>
            <img
              src={physioImg.url}
              alt="A Reliance nurse supporting a client with mobility exercises"
              width={1200}
              height={900}
              loading="lazy"
              className="mt-8 hidden w-full rounded-2xl object-cover lg:block"
            />
          </div>
          <div className="space-y-5">
            {careTeam.map((t, i) => {
              const Icon = teamIcons[i] ?? HandHeart;
              return (
                <article key={t.title} className="rounded-xl border border-border bg-card p-7">
                  <div className="flex items-center gap-3">
                    <Icon className="size-6 text-ember" aria-hidden />
                    <h3 className="font-display text-xl font-bold text-navy">
                      {t.title}{" "}
                      <span className="font-sans text-sm font-semibold text-muted-foreground">
                        ({t.subtitle})
                      </span>
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t.body}</p>
                </article>
              );
            })}
            <Link
              to="/services"
              hash="packages"
              className="inline-block text-sm font-bold text-navy underline underline-offset-4 hover:text-ember"
            >
              See our flexible care packages
            </Link>
          </div>
        </div>
      </section>

      <section id="values" className="bg-navy text-primary-foreground">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="font-display text-3xl font-bold md:text-4xl">Our Core Values</h2>
          <span className="mt-4 block h-1 w-14 rounded-full bg-gold" aria-hidden />
          <ul className="mt-10 flex flex-wrap gap-3">
            {coreValues.map((v) => (
              <li
                key={v}
                className="rounded-full border border-primary-foreground/25 px-5 py-2.5 text-sm font-semibold"
              >
                {v}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-20 text-center">
        <p className="font-display text-2xl leading-snug text-navy md:text-3xl">
          “Let our family take care of yours.”
        </p>
        <p className="mt-4 text-sm font-semibold tracking-widest text-muted-foreground uppercase">
          {site.coordinator} · Care Coordinator
        </p>
      </section>

      <CtaBand />
    </>
  );
}
