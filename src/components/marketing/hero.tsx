import { Button } from "@/components/ui/button";
import { ConnectedSystemsGraphic } from "@/components/marketing/connected-systems-graphic";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-grid">
      <div className="container-page grid gap-12 py-20 sm:py-28 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent">
            RayneOps
          </p>
          <h1 className="balance-text mt-4 font-display text-4xl font-semibold tracking-tight text-fg sm:text-5xl lg:text-6xl">
            Engineering Intelligence. Automating Possibilities.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-muted">
            We build intelligent software, autonomous AI agents, and
            automation solutions that transform how people and
            organizations work.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button href="/products" size="lg">
              Explore Our Products
            </Button>
            <Button href="/contact" variant="secondary" size="lg">
              Work With Us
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
