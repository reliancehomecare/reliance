import { Link } from "@tanstack/react-router";
import { Phone, Mail, Instagram, MessageCircle } from "lucide-react";
import { site } from "@/lib/site";
import { Wordmark } from "./wordmark";

export function SiteFooter() {
  return (
    <footer className="bg-navy-deep text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <Wordmark inverted />
          <p className="mt-4 max-w-xs text-sm text-primary-foreground/75">
            Let our family take care of yours. Hospital-level care, delivered to the
            comfort of your home in {site.area}.
          </p>
          <p className="mt-4 font-display text-lg text-gold">“{site.tagline}”</p>
        </div>

        <div>
          <h2 className="text-sm font-bold tracking-widest text-gold uppercase">
            Explore
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              { to: "/services", label: "Our Services" },
              { to: "/pricing", label: "Care Packages" },
              { to: "/about", label: "About Us" },
              { to: "/testimonials", label: "Testimonials" },
              { to: "/faq", label: "FAQs" },
              { to: "/contact", label: "Contact Us" },
            ].map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="text-primary-foreground/80 transition-colors hover:text-gold"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold tracking-widest text-gold uppercase">
            Reach Us
          </h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a
                href={site.phoneHref}
                className="flex items-center gap-3 text-primary-foreground/85 hover:text-gold"
              >
                <Phone className="size-4 text-gold" aria-hidden />
                {site.phone}
              </a>
            </li>
            <li>
              <a
                href={site.whatsappHref}
                className="flex items-center gap-3 text-primary-foreground/85 hover:text-gold"
              >
                <MessageCircle className="size-4 text-leaf" aria-hidden />
                WhatsApp us
              </a>
            </li>
            <li>
              <a
                href={site.emailHref}
                className="flex items-center gap-3 text-primary-foreground/85 hover:text-gold"
              >
                <Mail className="size-4 text-gold" aria-hidden />
                {site.email}
              </a>
            </li>
            <li>
              <a
                href={site.instagramHref}
                className="flex items-center gap-3 text-primary-foreground/85 hover:text-gold"
              >
                <Instagram className="size-4 text-ember" aria-hidden />
                {site.instagram}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/15">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-primary-foreground/60">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
