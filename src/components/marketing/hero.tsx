import { Button } from "@/components/ui/button";
import { ConnectedSystemsGraphic } from "@/components/marketing/connected-systems-graphic";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-grid">
      <div className="container-page grid gap-12 py-20 sm:py-28 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent">
            AI Systems, Automation &amp; Go-To-Market Engineering
          </p>
          <h1 className="balance-text mt-4 font-display text-4xl font-semibold tracking-tight text-fg sm:text-5xl lg:text-6xl">
            Engineering intelligent systems. Building what comes next.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-muted">
            We build AI-powered automation and go-to-market systems that help businesses operate smarter, while developing
            software products and next-generation engineering technologies.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button href="/contact#project-enquiry" size="lg">
              Discuss a Project
            </Button>
            <Button href="#capabilities" variant="secondary" size="lg">
              Explore Our Work
            </Button>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md text-fg lg:max-w-none">
          <ConnectedSystemsGraphic className="h-auto w-full" />
        </div>
      </div>
    </section>
  );
}
