const STAGES = [
  { n: "01", name: "Target", detail: "Ideal customer and segments", approval: true },
  { n: "02", name: "Source", detail: "Accounts and contacts from approved sources", approval: false },
  { n: "03", name: "Qualify", detail: "Criteria, scoring and routing", approval: false },
  { n: "04", name: "Engage", detail: "Sequences and messages", approval: true },
  { n: "05", name: "Follow up", detail: "Owners, tasks and timings", approval: false },
  { n: "06", name: "Measure", detail: "Pipeline against agreed measures", approval: false },
];

/** A static diagram of how a GTM system's stages connect. It shows structure, not data. */
export function GtmSystemMap() {
  return (
    <figure className="app-window overflow-hidden rounded-2xl">
      <div className="relative px-5 py-6 sm:px-7">
        <ol className="space-y-3" aria-label="Stages of a go-to-market system">
          {STAGES.map((stage) => (
            <li key={stage.n} className="flex items-center gap-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border-strong bg-surface-raised font-display text-xs font-semibold text-accent">
                {stage.n}
              </span>
              <div className="flex min-w-0 flex-1 items-center justify-between gap-3 rounded-lg border border-border bg-bg px-3.5 py-2.5">
                <div className="min-w-0">
                  <p className="font-display text-sm font-semibold text-fg">{stage.name}</p>
                  <p className="text-xs text-fg-muted">{stage.detail}</p>
                </div>
                {stage.approval ? (
                  <span className="shrink-0 rounded-full border border-human-border bg-human-soft px-2 py-0.5 text-[11px] font-medium text-human-text">You approve</span>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
      <figcaption className="border-t border-border px-5 py-3 text-xs text-fg-subtle sm:px-7">
        Diagram of a typical GTM system. Results feed back into targeting.
      </figcaption>
    </figure>
  );
}
