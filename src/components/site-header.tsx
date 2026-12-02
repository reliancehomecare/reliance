import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { services, site } from "@/lib/site";
import { Wordmark } from "./wordmark";

const before = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
] as const;

const after = [
  { to: "/diaspora", label: "Diaspora Family Care" },
  { to: "/partnerships", label: "Partnerships" },
  { to: "/community-training", label: "Community & Training" },
  { to: "/contact", label: "Contact Us" },
] as const;

const linkClass =
  "text-[0.82rem] font-semibold whitespace-nowrap transition-colors hover:text-navy";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5">
        <Link to="/" className="shrink-0" onClick={() => setOpen(false)}>
          <Wordmark />
        </Link>

        <nav className="hidden items-center gap-4 xl:flex" aria-label="Main">
          {before.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ className: "text-navy" }}
              inactiveProps={{ className: "text-muted-foreground" }}
              className={linkClass}
            >
              {item.label}
            </Link>
          ))}

          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <div className="flex items-center gap-1">
              <Link
                to="/services"
                activeProps={{ className: "text-navy" }}
                inactiveProps={{ className: "text-muted-foreground" }}
                className={linkClass}
              >
                Our Services
              </Link>
              <button
                type="button"
                aria-label="Show services"
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen((v) => !v)}
                className="rounded p-0.5 text-muted-foreground hover:text-navy"
              >
                <ChevronDown
                  className={`size-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`}
                  aria-hidden
                />
              </button>
            </div>
            {servicesOpen && (
              <div className="absolute top-full left-1/2 w-80 -translate-x-1/2 pt-3">
                <ul className="rounded-xl border border-border bg-background p-2 shadow-xl">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link
                        to="/services"
                        hash={s.slug}
                        onClick={() => setServicesOpen(false)}
                        className="block rounded-lg px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-sand"
                      >
                        {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {after.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeProps={{ className: "text-navy" }}
              inactiveProps={{ className: "text-muted-foreground" }}
              className={linkClass}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          to="/contact"
          className="hidden shrink-0 rounded-full bg-navy px-4 py-2.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-navy-deep xl:inline-block"
        >
          Book a Consultation
        </Link>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="rounded-md p-2 text-navy xl:hidden"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <div className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-border bg-background xl:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-5 py-3" aria-label="Mobile">
            {before.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{ className: "text-navy" }}
                inactiveProps={{ className: "text-muted-foreground" }}
                className="border-b border-border/60 py-3.5 text-base font-semibold"
              >
                {item.label}
              </Link>
            ))}
            <div className="border-b border-border/60 py-3.5">
              <Link
                to="/services"
                onClick={() => setOpen(false)}
                className="text-base font-semibold text-navy"
              >
                Our Services
              </Link>
              <ul className="mt-2 space-y-1 border-l-2 border-gold pl-4">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link
                      to="/services"
                      hash={s.slug}
                      onClick={() => setOpen(false)}
                      className="block py-1.5 text-sm font-semibold text-muted-foreground"
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            {after.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                activeProps={{ className: "text-navy" }}
                inactiveProps={{ className: "text-muted-foreground" }}
                className="border-b border-border/60 py-3.5 text-base font-semibold last:border-0"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-4 rounded-full bg-navy px-5 py-3 text-center text-sm font-bold text-primary-foreground"
            >
              Book a Consultation
            </Link>
            <a
              href={site.phoneHref}
              className="mt-3 mb-2 rounded-full border-2 border-navy px-5 py-3 text-center text-sm font-bold text-navy"
            >
              Call {site.phone}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
