import { createFileRoute, Link } from "@tanstack/react-router";
import { Brain, GraduationCap, HeartPulse, Megaphone, School, Users } from "lucide-react";
import { CtaBand } from "@/components/cta-band";
import { community } from "@/lib/site";

const activityImg = { url: "/images/community-activity.webp" };

const title = "Community & Training — Caregiver Training in Nairobi | Reliance Care and Wellness";
const description =
  "Caregiver training, family caregiver education, dementia awareness, first aid and home safety, and community workshops from Reliance Care and Wellness Agency in Nairobi.";

export const Route = createFileRoute("/community-training")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/community-training" },
    ],
    links: [{ rel: "canonical", href: "/community-training" }],
  }),
  component: CommunityTrainingPage,
});

const icons = [GraduationCap, Users, Brain, HeartPulse, School, Megaphone];

function CommunityTrainingPage() {
  return (
    <>
      <section className="bg-navy text-primary-foreground">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:py-20 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-gold uppercase">
              Community &amp; Training
            </p>
            <h1 className="mt-3 font-display text-4xl leading-tight font-bold md:text-5xl">
              {community.headline}
            </h1>
            <span className="mt-4 block h-1 w-14 rounded-full bg-gold" aria-hidden />
            <p className="mt-6 text-primary-foreground/80">{community.intro}</p>
            <Link
              to="/contact"
              className="mt-8 inline-block rounded-full bg-gold px-7 py-3.5 text-sm font-bold text-navy-deep transition-colors hover:bg-gold-soft"
            >
              Enquire About Training
            </Link>
          </div>
          <img
            src={activityImg.url}
            alt="A Reliance caregiver leading a board game activity with clients"
            width={720}
            height={481}
            className="w-full rounded-2xl object-cover"
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="rule-gold font-display text-3xl font-bold text-navy-deep md:text-4xl">
          Our Programmes
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {community.programmes.map((p, i) => {
            const Icon = icons[i] ?? GraduationCap;
            return (
              <article key={p.title} className="rounded-xl border border-border bg-card p-7">
                <Icon className="size-7 text-ember" aria-hidden />
                <h3 className="mt-4 font-display text-xl font-bold text-navy">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              </article>
            );
          })}
        </div>
        <p className="mt-12 max-w-3xl font-display text-xl leading-relaxed text-navy">
          {community.closing}
        </p>
      </section>

      <CtaBand
        title="Bring training to your team or community"
        body="Tell us who you’d like to train and we’ll tailor a programme to your needs."
        buttonLabel="Enquire About Training"
      />
    </>
  );
}
