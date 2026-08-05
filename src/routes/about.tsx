import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, HeartHandshake } from "lucide-react";
const clinicalImg = { url: "/images/physio.webp" };
import { CtaBand } from "@/components/cta-band";
import { steps, site } from "@/lib/site";

const title = "About Reliance Homecare — Your Care Our Duty";
const description =
  "Why families across Nairobi trust Reliance Homecare: unbroken continuity of care, rigorously vetted caregivers, and a simple three-step onboarding.";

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

function AboutPage() {
  return (
    <>
      <section className="bg-navy text-primary-foreground">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <h1 className="font-display text-4xl font-bold md:text-5xl">
            Your Care Our Duty
          </h1>
          <span className="mt-4 block h-1 w-14 rounded-full bg-gold" aria-hidden />
          <p className="mt-6 max-w-2xl text-primary-foreground/75">
            Reliance Homecare exists for one reason: so families in {site.area} never
            have to choose between professional medical care and the comfort of home.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-2">
        <img
          src={clinicalImg.url}
          alt="A Reliance Homecare nurse attending to an elderly client"
          width={1200}
          height={900}
          loading="lazy"
          className="w-full rounded-2xl object-cover"
        />
        <div>
          <h2 className="rule-gold font-display text-3xl font-bold text-navy-deep">
            Why Us?
          </h2>
          <div className="mt-10 space-y-9">
            <div className="flex gap-5">
              <ShieldCheck className="mt-1 size-8 shrink-0 text-ember" aria-hidden />
              <div>
                <h3 className="font-display text-xl font-bold text-navy">
                  Unbroken Continuity of Care
                </h3>
                <p className="mt-2 text-muted-foreground">
                  We understand the deep anxiety that comes when a caregiver suddenly
                  fails to show up. With our deep network of trained professionals, you
                  are never left stranded. If your primary caregiver falls ill, we
                  instantly provide a seamless, fully briefed replacement.
                </p>
              </div>
            </div>
            <div className="flex gap-5">
              <HeartHandshake className="mt-1 size-8 shrink-0 text-ember" aria-hidden />
              <div>
                <h3 className="font-display text-xl font-bold text-navy">
                  Empathetic, Vetted Professionals
                </h3>
                <p className="mt-2 text-muted-foreground">
                  We don't just send anyone into your home. Our team undergoes rigorous
                  background checks and clinical training. We match our caregivers based
                  on their personality, warmth, and patience, ensuring they bring true
                  joy and dignity into your home.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-sand">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="rule-gold font-display text-3xl font-bold text-navy-deep">
            How It Works
          </h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step.title} className="rounded-xl bg-card p-7">
                <span className="flex size-10 items-center justify-center rounded-full bg-navy font-display text-lg font-bold text-gold">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-navy">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{step.body}</p>
              </li>
            ))}
          </ol>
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
