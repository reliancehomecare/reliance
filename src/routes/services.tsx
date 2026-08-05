import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
const physioImg = { url: "/images/physio.webp" };
const careImg = { url: "/images/care.webp" };
const maternityImg = { url: "/images/muslim_mother.webp" };
import { CtaBand } from "@/components/cta-band";
import { services, specialized } from "@/lib/site";

const title = "Our Services — Elder, Maternity & Clinical Home Care | Reliance Homecare";
const description =
  "Elder care, general and post-surgical care, maternity support and clinical nutrition, delivered at home by vetted nurses and certified nurse aides.";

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

const images = [physioImg.url, careImg.url, maternityImg.url];

function ServicesPage() {
  return (
    <>
      <section className="bg-navy text-primary-foreground">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <h1 className="font-display text-4xl font-bold md:text-5xl">Our Services</h1>
          <span className="mt-4 block h-1 w-14 rounded-full bg-gold" aria-hidden />
          <p className="mt-6 max-w-2xl text-primary-foreground/75">
            Delivering hospital-level care directly to the comfort of your home — with
            professionals matched to both the clinical picture and the person.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-16 px-5 py-20">
        {services.map((s, i) => (
          <article
            key={s.slug}
            className="grid items-center gap-10 md:grid-cols-2"
          >
            <div className={i % 2 === 1 ? "md:order-2" : undefined}>
              <h2 className="font-display text-3xl font-bold text-navy-deep">
                {s.title}
              </h2>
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
            {images[i] ? (
              <img
                src={images[i]!}
                alt={`${s.title} at home with Reliance Homecare`}
                width={1200}
                height={900}
                loading="lazy"
                className="w-full rounded-2xl object-cover"
              />
            ) : (
              <div className="rounded-2xl bg-sand p-10">
                <p className="font-display text-2xl leading-snug text-navy">
                  “Delivering hospital-level care directly to the comfort of your
                  home.”
                </p>
              </div>
            )}
          </article>
        ))}
      </section>

      <section className="bg-muted">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="rule-gold font-display text-3xl font-bold text-navy-deep md:text-4xl">
            Specialized Care
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {specialized.map((sp) => (
              <article
                key={sp.name}
                className="rounded-xl border border-border bg-card p-7"
              >
                <span className="text-xs font-bold tracking-widest text-ember uppercase">
                  {sp.badge}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-navy">
                  {sp.name}
                </h3>
                <p className="mt-3 font-display text-2xl font-bold text-navy-deep">
                  {sp.price}{" "}
                  <span className="font-sans text-sm font-semibold text-muted-foreground">
                    {sp.unit}
                  </span>
                </p>
                <p className="mt-4 text-sm text-muted-foreground">{sp.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Not sure which service fits?"
        body="Our care coordinator will walk you through the options in a free consultation."
      />
    </>
  );
}
