import { Link } from "@tanstack/react-router";
import { Phone, Mail, Instagram, MessageCircle, MapPin } from "lucide-react";
import { site } from "@/lib/site";
import { Wordmark } from "./wordmark";

const explore = [
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Our Services" },
  { to: "/diaspora", label: "Diaspora Family Care" },
  { to: "/partnerships", label: "Corporate & Institutional Partnerships" },
  { to: "/community-training", label: "Community & Training" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/faq", label: "FAQs" },
  { to: "/contact", label: "Contact Us" },
  { to: "/privacy-policy", label: "Privacy Policy" },
] as const;

export function SiteFooter() {
  return (
    <footer className="bg-navy-deep text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.2fr_1fr_1.1fr]">
        <div>
          <Wordmark inverted />
          <p className="mt-5 max-w-xs text-sm text-primary-foreground/75">
            A fully registered, women-led care and wellness organisation supporting
            individuals and families in {site.area}.
          </p>
          <p className="mt-4 font-display text-lg text-gold">“{site.tagline}”</p>
        </div>

        <div>
          <h2 className="text-sm font-bold tracking-widest text-gold uppercase">
            Explore
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {explore.map((l) => (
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
                href={site.mapHref}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-3 text-primary-foreground/85 hover:text-gold"
              >
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
                <span>
                  {site.address.building}
                  <br />
                  {site.address.street}, {site.address.city}
                </span>
              </a>
            </li>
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
                className="flex items-center gap-3 break-all text-primary-foreground/85 hover:text-gold"
              >
                <Mail className="size-4 shrink-0 text-gold" aria-hidden />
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
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-primary-foreground/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name} ({site.registration}). All rights
            reserved.
          </p>
          <Link
            to="/privacy-policy"
            className="font-semibold text-primary-foreground/85 underline underline-offset-4 hover:text-gold"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
