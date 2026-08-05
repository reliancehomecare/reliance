import { Link } from "@tanstack/react-router";
import { site } from "@/lib/site";

export function CtaBand({
  title = "Let our family take care of yours",
  body = "Reach out today to schedule your free care assessment. No obligation, no cost.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="bg-gold">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-14 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="font-display text-3xl font-bold text-navy-deep md:text-4xl">
            {title}
          </h2>
          <p className="mt-2 max-w-xl text-navy-deep/80">{body}</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Link
            to="/contact"
            className="rounded-full bg-navy px-7 py-3.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-navy-deep"
          >
            Book Free Assessment
          </Link>
          <a
            href={site.phoneHref}
            className="rounded-full border-2 border-navy px-7 py-3.5 text-sm font-bold text-navy transition-colors hover:bg-navy hover:text-primary-foreground"
          >
            Call {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
