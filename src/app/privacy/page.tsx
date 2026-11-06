import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description: "How RayneOps collects, uses, stores, and deletes information from this website, project enquiries, privacy requests, and RayneOps Insights.",
  path: "/privacy",
});

// Describes the data flows implemented in the code. Items that need an owner decision are not stated here as settled.
export default function PrivacyPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
      <article className="container-page max-w-2xl py-16 sm:py-20">
        <h1 className="mt-8 font-display text-3xl font-semibold tracking-tight text-fg">Privacy Policy</h1>
        <p className="mt-2 text-sm text-fg-muted">Last updated November 2026. Controller: RayneOps.</p>

        <div className="mt-8 space-y-8 text-base leading-relaxed text-fg-muted">
          <Section title="What we collect">
            <ul className="list-disc space-y-2 pl-5">
              <li><strong className="text-fg">Contact and project enquiries:</strong> name, work or contact email, organization, enquiry category, project description, and any timeline or budget range you provide. These are sent by email to the RayneOps inbox. We do not store them in a database.</li>
              <li><strong className="text-fg">Privacy requests:</strong> the email address, request type, and details you send. These are sent by email to the RayneOps inbox. We do not store them in a database.</li>
              <li><strong className="text-fg">RayneOps Insights:</strong> your email address and your consent, recorded with the time it was given and the version of the consent text. Subscriptions become active only after you confirm by email. Subscriber records are held in Brevo.</li>
              <li><strong className="text-fg">Cookies:</strong> a single cookie that records your cookie choice. See the Cookie Policy.</li>
              <li><strong className="text-fg">Legacy records:</strong> subscription and early-access records collected before this change, including records from the RayneChat early-access programme, which has been discontinued. These are held in a separate database. They are not used to send email, and the website does not read them.</li>
            </ul>
          </Section>

          <Section title="How we use it">
            <p>
              We use enquiry and privacy-request information to respond to you. We use subscriber information to send RayneOps
              Insights to people who have confirmed their subscription. We do not sell personal information, and we do not use
              it for advertising.
            </p>
          </Section>

          <Section title="Service providers">
            <p>
              We use Brevo to send enquiry and privacy-request email, and to hold RayneOps Insights subscriptions as contacts.
              Brevo acts on our instructions. The website is hosted on Vercel. Legacy records are held in a separate database
              that the website does not use.
            </p>
          </Section>

          <Section title="Passwords">
            <p>We never ask you for a password by email, and we never send passwords by email.</p>
          </Section>

          <Section title="How long we keep information">
            <ul className="list-disc space-y-2 pl-5">
              <li>RayneOps Insights subscribers: while you remain subscribed. If you unsubscribe, your address stays on Brevo&rsquo;s suppression list so that we do not email you again.</li>
              <li>Enquiries and privacy requests: in the RayneOps inbox for as long as needed to respond and to keep our records.</li>
              <li>Legacy records: kept until they are migrated or deleted. No deletion has yet taken place.</li>
            </ul>
          </Section>

          <Section title="Your choices and deletion">
            <p>
              You can unsubscribe from RayneOps Insights using the link in any email, or with the unsubscribe form on the Insights
              page. You can ask for access to, or deletion of, your information on the{" "}
              <a href="/privacy/requests" className="text-accent underline underline-offset-2">privacy requests page</a>, or by
              emailing rayneops.hq@gmail.com. We will respond within the period required by applicable law.
            </p>
          </Section>

          <Section title="Contact">
            <p>
              Questions about this policy can be sent through the{" "}
              <a href="/contact" className="text-accent underline underline-offset-2">contact form</a>, or by email to
              rayneops.hq@gmail.com.
            </p>
          </Section>
        </div>
      </article>
    </>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-xl font-semibold text-fg">{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}
