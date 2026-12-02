import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { site } from "@/lib/site";

const title = "Privacy Policy | Reliance Care and Wellness Agency";
const description =
  "How Reliance Care and Wellness Agency collects, uses, shares and protects your personal information, and your rights under Kenya's Data Protection Act, 2019.";

const lastUpdated = "November 2026";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/privacy-policy" },
    ],
    links: [{ rel: "canonical", href: "/privacy-policy" }],
  }),
  component: PrivacyPolicyPage,
});

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28">
      <h2 className="font-display text-2xl font-bold text-navy-deep">{title}</h2>
      <div className="mt-4 space-y-4 text-[0.95rem] leading-relaxed text-muted-foreground">
        {children}
      </div>
    </section>
  );
}

function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-ember">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

const contents = [
  ["who-we-are", "Who we are"],
  ["what-we-collect", "Information we collect"],
  ["how-we-use", "How we use your information"],
  ["legal-basis", "Our legal basis"],
  ["health-information", "Health information"],
  ["sharing", "Who we share it with"],
  ["outside-kenya", "Transfers outside Kenya"],
  ["retention", "How long we keep it"],
  ["security", "How we protect it"],
  ["your-rights", "Your rights"],
  ["children", "Children and newborns"],
  ["changes", "Changes to this policy"],
  ["contact", "Contact us"],
] as const;

function PrivacyPolicyPage() {
  return (
    <>
      <section className="bg-navy text-primary-foreground">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <h1 className="font-display text-4xl font-bold md:text-5xl">Privacy Policy</h1>
          <span className="mt-4 block h-1 w-14 rounded-full bg-gold" aria-hidden />
          <p className="mt-6 max-w-2xl text-primary-foreground/80">
            We respect your privacy and the trust you place in us when you share
            information about yourself or someone you care for. This policy explains how{" "}
            {site.name} handles personal information, in line with Kenya’s Data
            Protection Act, 2019.
          </p>
          <p className="mt-4 text-sm text-primary-foreground/60">Last updated: {lastUpdated}</p>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-[230px_1fr]">
        <nav aria-label="Contents" className="hidden lg:block">
          <div className="sticky top-28">
            <p className="text-xs font-bold tracking-widest text-ember uppercase">Contents</p>
            <ol className="mt-4 space-y-2 text-sm">
              {contents.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} className="text-navy hover:text-ember">
                    {label}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <article className="max-w-3xl space-y-12">
          <Section id="who-we-are" title="1. Who we are">
            <p>
              {site.name} (“Reliance”, “we”, “us”) is a fully registered care and wellness
              organisation based at {site.address.full}. We are responsible for the
              personal information we collect through this website and when we arrange
              and provide care.
            </p>
            <p>
              This policy applies to information collected through our website, our
              consultation form, and when you contact us by phone, WhatsApp, email or in
              person.
            </p>
          </Section>

          <Section id="what-we-collect" title="2. Information we collect">
            <p className="font-semibold text-navy">Information you give us</p>
            <p>When you book a consultation or contact us, we may collect:</p>
            <List
              items={[
                "Your full name, telephone number and (optionally) email address",
                "Your current location",
                "Who requires support, the type of care you are interested in and your preferred package",
                "A brief description of the situation, which may include information about someone’s health or care needs",
                "Your preferred date/time and contact method, and your consent to be contacted",
              ]}
            />
            <p className="font-semibold text-navy">Information we collect when we provide care</p>
            <p>
              If you go ahead with a consultation and care, we collect the information we
              need to assess needs and plan safe care. This may include details of the
              person receiving care, their health and daily routines, their home
              environment, and the contact details of family members or representatives
              you ask us to keep informed.
            </p>
            <p className="font-semibold text-navy">Information collected when you use our website</p>
            <p>
              Our website is hosted on Cloudflare, which processes technical information
              such as your IP address, browser type and the pages you request in order to
              deliver the website and protect it from misuse. We do not use advertising or
              tracking cookies.
            </p>
            <p>
              Our contact page shows an embedded Google Map, and our website uses Google
              Fonts. When these load, Google may receive your IP address and may set its own
              cookies, as described in Google’s own privacy policy.
            </p>
          </Section>

          <Section id="how-we-use" title="3. How we use your information">
            <p>We use your information to:</p>
            <List
              items={[
                "Respond to your enquiry and arrange a consultation",
                "Assess care needs and recommend the right care professional and package",
                "Plan, provide, coordinate and review care",
                "Keep you, and family members you nominate, informed — including families arranging care from abroad",
                "Manage our services, keep records, and meet our legal and professional obligations",
              ]}
            />
            <p>We do not sell your personal information or use it for advertising.</p>
          </Section>

          <Section id="legal-basis" title="4. Our legal basis">
            <p>We process personal information only where the law allows, namely:</p>
            <List
              items={[
                "Your consent — for example, when you submit our consultation form",
                "To take steps you have asked for before providing a service, and to provide the services you have agreed to",
                "To comply with our legal obligations",
                "Our legitimate interests in running a safe and well-organised care service, where these do not override your rights",
              ]}
            />
            <p>
              You can withdraw your consent at any time by contacting us. This does not
              affect anything we did before you withdrew it.
            </p>
          </Section>

          <Section id="health-information" title="5. Health information">
            <p>
              Information about a person’s health is sensitive personal data under the
              Data Protection Act, 2019, and we give it extra protection. We collect and
              use health information only with explicit consent and only to plan and
              provide care. Access is limited to the members of our team and the
              professionals directly involved in that person’s care, who are bound to keep
              it confidential.
            </p>
            <p>
              Please share only what is needed in our online form — we will ask for more
              detail, privately, during the consultation and assessment.
            </p>
          </Section>

          <Section id="sharing" title="6. Who we share it with">
            <p>We share personal information only when necessary, with:</p>
            <List
              items={[
                "Caregivers, Nursing Assistants and Registered Nurses assigned to provide care",
                "External professionals, such as physiotherapists, occupational therapists or speech therapists, when you agree to a referral",
                "Family members or representatives you authorise us to update",
                "Service providers that help us run our website and communications — such as website hosting (Cloudflare), email delivery (Resend) and email (Google) — who may only use the information to provide their service to us",
                "Authorities or emergency services, where the law requires it or where it is necessary to protect someone’s life or safety",
              ]}
            />
          </Section>

          <Section id="outside-kenya" title="7. Transfers outside Kenya">
            <p>
              Some of our service providers store or process information on servers
              outside Kenya. Where this happens, we use reputable providers that apply
              appropriate safeguards to protect personal information, as required by the
              Data Protection Act, 2019.
            </p>
          </Section>

          <Section id="retention" title="8. How long we keep it">
            <List
              items={[
                "Enquiries that do not lead to care are kept for up to 12 months, then deleted.",
                "Care records are kept for as long as we provide care, and afterwards for as long as required by law and professional standards.",
              ]}
            />
            <p>When information is no longer needed, we delete it or securely destroy it.</p>
          </Section>

          <Section id="security" title="9. How we protect it">
            <p>
              We use appropriate technical and organisational measures to protect personal
              information — including limiting access to people who need it, using secure,
              encrypted connections (HTTPS) on our website, and choosing service providers
              with strong security practices. No method of transmission or storage is
              completely secure, but we work to protect your information and will act
              promptly if a breach occurs.
            </p>
          </Section>

          <Section id="your-rights" title="10. Your rights">
            <p>Under the Data Protection Act, 2019, you have the right to:</p>
            <List
              items={[
                "Be informed of how your personal information is used",
                "Access the personal information we hold about you",
                "Object to the processing of all or part of your personal information",
                "Have false or misleading information corrected",
                "Have false or misleading information deleted",
                "Withdraw your consent at any time",
                "Request a copy of your information in a portable format, where applicable",
              ]}
            />
            <p>
              To exercise any of these rights, contact us using the details below. If you
              are not satisfied with how we handle your information, you can lodge a
              complaint with the Office of the Data Protection Commissioner (ODPC) at{" "}
              <a
                href="https://www.odpc.go.ke"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-navy underline underline-offset-4"
              >
                www.odpc.go.ke
              </a>
              .
            </p>
          </Section>

          <Section id="children" title="11. Children and newborns">
            <p>
              Our postnatal and family support services may involve information about
              babies and children. This information is provided by parents or guardians,
              used only to provide care, and handled with particular care. Our website is
              not directed at children.
            </p>
          </Section>

          <Section id="changes" title="12. Changes to this policy">
            <p>
              We may update this policy from time to time. The latest version will always
              be on this page, with the date it was last updated.
            </p>
          </Section>

          <Section id="contact" title="13. Contact us">
            <p>For any questions about this policy or your personal information:</p>
            <address className="rounded-xl border border-border bg-sand p-6 not-italic text-navy">
              <strong>{site.name}</strong>
              <br />
              {site.address.building}, {site.address.street}, {site.address.city}
              <br />
              Telephone / WhatsApp:{" "}
              <a href={site.phoneHref} className="underline underline-offset-4">
                {site.phone}
              </a>
              <br />
              Email:{" "}
              <a href={site.emailHref} className="break-all underline underline-offset-4">
                {site.email}
              </a>
            </address>
            <p>
              Or{" "}
              <Link to="/contact" className="font-semibold text-navy underline underline-offset-4">
                send us a message
              </Link>
              .
            </p>
          </Section>
        </article>
      </div>
    </>
  );
}
