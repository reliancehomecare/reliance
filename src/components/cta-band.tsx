import { Link } from "@tanstack/react-router";
import { site } from "@/lib/site";

export function CtaBand({
  title = "Let’s Talk About the Care You Need",
  body = "Book a consultation and we’ll work with you to understand your needs and explore the right support.",
  buttonLabel = "Book a Consultation",
}: {
  title?: string;
  body?: string;
  buttonLabel?: string;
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
            {buttonLabel}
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
