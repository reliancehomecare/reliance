import { createFileRoute, Link } from "@tanstack/react-router";
import { ClipboardCheck, MessagesSquare, UserCheck, Video } from "lucide-react";
import { CtaBand } from "@/components/cta-band";
import { diaspora, steps } from "@/lib/site";

const careImg = { url: "/images/care.webp" };

const title = "Diaspora Family Care — Care for Loved Ones in Nairobi | Reliance Care and Wellness";
const description =
  "Living abroad? Reliance Care and Wellness Agency is your trusted, registered care partner in Nairobi — virtual consultations across time zones, in-person assessments, vetted care personnel and regular family updates.";

export const Route = createFileRoute("/diaspora")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/diaspora" },
    ],
    links: [{ rel: "canonical", href: "/diaspora" }],
  }),
  component: DiasporaPage,
});

const icons = [Video, ClipboardCheck, UserCheck, MessagesSquare];

function DiasporaPage() {
  return (
    <>
      <section className="bg-navy text-primary-foreground">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:py-20 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-gold uppercase">
              Diaspora Family Care
            </p>
            <h1 className="mt-3 font-display text-4xl leading-tight font-bold md:text-5xl">
              {diaspora.headline}
            </h1>
            <span className="mt-4 block h-1 w-14 rounded-full bg-gold" aria-hidden />
            <p className="mt-6 text-primary-foreground/80">{diaspora.intro}</p>
            <Link
              to="/contact"
              className="mt-8 inline-block rounded-full bg-gold px-7 py-3.5 text-sm font-bold text-navy-deep transition-colors hover:bg-gold-soft"
            >
              Book a Diaspora Consultation
            </Link>
          </div>
          <img
            src={careImg.url}
            alt="A Reliance caregiver holding the hand of an elderly client"
            width={1200}
            height={900}
            className="w-full rounded-2xl object-cover"
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="rule-gold font-display text-3xl font-bold text-navy-deep md:text-4xl">
          How We Support Families Abroad
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {diaspora.points.map((p, i) => {
            const Icon = icons[i] ?? Video;
            return (
              <article key={p.title} className="flex gap-5 rounded-xl border border-border bg-card p-7">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-navy/5">
                  <Icon className="size-6 text-ember" aria-hidden />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-navy">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-sand">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="rule-gold font-display text-3xl font-bold text-navy-deep">
            How It Works
          </h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li key={step.title} className="rounded-xl bg-card p-6">
                <span className="flex size-10 items-center justify-center rounded-full bg-navy font-display text-lg font-bold text-gold">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-navy">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand
        title="Arrange care for someone you love"
        body="Schedule an online or phone consultation with our Care Coordinator at a time that works for you."
        buttonLabel="Book a Diaspora Consultation"
      />
    </>
  );
}
