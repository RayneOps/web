import Link from "next/link";

import { NewsletterForm } from "@/components/forms/newsletter-form";
import { Logo } from "@/components/marketing/logo";
import { footerNav } from "@/lib/data/nav";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="container-page py-16">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Logo showTagline />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-fg-muted">
              RayneOps is an AI technology company operating across go-to-market systems, intelligent automation, software products, and autonomous aerial engineering.
            </p>
          </div>

          {footerNav.map((column) => (
            <div key={column.heading}>
              <h3 className="text-sm font-semibold text-fg">
                {column.heading}
              </h3>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-fg-muted transition-colors hover:text-fg"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <section aria-labelledby="footer-newsletter-heading" className="mt-12 grid gap-8 border-t border-border pt-10 md:grid-cols-2 md:items-start">
          <div>
            <h3 id="footer-newsletter-heading" className="text-sm font-semibold text-fg">
              Get RayneOps Insights
            </h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-fg-muted">
              Updates on AI, automation, go-to-market systems, software and engineering.
            </p>
          </div>
          <div className="max-w-md">
            <NewsletterForm compact />
          </div>
        </section>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-8 text-sm text-fg-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 RayneOps. All rights reserved.</p>
          <p>Engineering intelligent systems. Building what comes next.</p>
        </div>
      </div>
    </footer>
  );
}
