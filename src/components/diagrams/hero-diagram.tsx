/**
 * Hero illustration: several kinds of input converge on an AI-assisted step, rules decide whether a
 * person reviews the result, and every path ends in a logged outcome. Original SVG, no product UI.
 * Connectors draw in once; under reduced motion the finished diagram is shown immediately.
 */
const NODE = "fill-surface stroke-border-strong";
const LABEL = "fill-fg font-display";
const SUB = "fill-fg-muted";

const INPUTS = [
  { y: 56, label: "Enquiry" },
  { y: 178, label: "Document" },
  { y: 300, label: "Lead or event" },
];

export function HeroDiagram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 720 400" className={className} role="img" aria-labelledby="hero-diagram-title hero-diagram-desc">
      <title id="hero-diagram-title">Illustrative automation workflow</title>
      <desc id="hero-diagram-desc">
        An enquiry, a document and a lead or system event feed an AI-assisted classification step. Rules then send the result either to
        human review or to automatic handling within agreed limits. Both paths end in a logged outcome.
      </desc>

      <g fill="none" strokeWidth="1.5" className="stroke-fg-subtle">
        <path pathLength={1} className="draw-path" d="M132 76 C152 76 152 198 172 198" />
        <path pathLength={1} className="draw-path" d="M132 198 H172" />
        <path pathLength={1} className="draw-path" d="M132 320 C152 320 152 198 172 198" />
        <path pathLength={1} className="draw-path" d="M292 198 H330" />
        <path pathLength={1} className="draw-path stroke-human" strokeWidth="2" d="M426 198 C446 198 446 124 466 124" />
        <path pathLength={1} className="draw-path" d="M426 198 C446 198 446 272 466 272" />
        <path pathLength={1} className="draw-path stroke-human" strokeWidth="2" d="M590 124 C609 124 609 198 628 198" />
        <path pathLength={1} className="draw-path" d="M590 272 C609 272 609 198 628 198" />
      </g>

      {INPUTS.map((input) => (
        <g key={input.label}>
          <rect x="12" y={input.y} width="120" height="40" rx="8" className={NODE} strokeWidth="1" />
          <text x="72" y={input.y + 25} textAnchor="middle" fontSize="13" className={LABEL}>
            {input.label}
          </text>
        </g>
      ))}
      <text x="72" y="30" textAnchor="middle" fontSize="11" letterSpacing="1.5" className={SUB}>
        INPUTS
      </text>

      <rect x="172" y="164" width="120" height="68" rx="10" className="fill-accent-soft stroke-accent" strokeWidth="1.25" />
      <text x="232" y="186" textAnchor="middle" fontSize="10" letterSpacing="1.2" className="fill-accent-text">
        AI-ASSISTED
      </text>
      <text x="232" y="205" textAnchor="middle" fontSize="13" className={LABEL}>
        Classify &amp;
      </text>
      <text x="232" y="221" textAnchor="middle" fontSize="13" className={LABEL}>
        extract
      </text>

      <rect x="330" y="172" width="96" height="52" rx="10" className={NODE} strokeWidth="1" />
      <text x="378" y="194" textAnchor="middle" fontSize="13" className={LABEL}>
        Apply
      </text>
      <text x="378" y="211" textAnchor="middle" fontSize="13" className={LABEL}>
        rules
      </text>

      <rect x="466" y="96" width="124" height="56" rx="10" className="fill-human-soft stroke-human" strokeWidth="1.5" />
      <text x="528" y="119" textAnchor="middle" fontSize="13" className={LABEL}>
        Human review
      </text>
      <text x="528" y="137" textAnchor="middle" fontSize="11" className={SUB}>
        approve · edit
      </text>
      <text x="528" y="80" textAnchor="middle" fontSize="10" letterSpacing="1.2" className="fill-human-text">
        WHEN UNSURE
      </text>

      <rect x="466" y="244" width="124" height="56" rx="10" className={NODE} strokeWidth="1" />
      <text x="528" y="267" textAnchor="middle" fontSize="13" className={LABEL}>
        Within rules
      </text>
      <text x="528" y="285" textAnchor="middle" fontSize="11" className={SUB}>
        reply · update
      </text>
      <text x="528" y="326" textAnchor="middle" fontSize="10" letterSpacing="1.2" className={SUB}>
        ROUTINE CASES
      </text>

      <rect x="628" y="170" width="80" height="56" rx="10" className="fill-fg" />
      <text x="668" y="194" textAnchor="middle" fontSize="12" className="fill-bg font-display">
        Outcome
      </text>
      <text x="668" y="211" textAnchor="middle" fontSize="11" className="fill-bg" opacity="0.75">
        logged
      </text>
    </svg>
  );
}

const COMPACT_STEPS = [
  { label: "Enquiry, document or lead", tone: "border border-border-strong bg-surface text-fg" },
  { label: "AI-assisted classification", tone: "border border-accent-soft-border bg-accent-soft text-fg" },
  { label: "Your rules applied", tone: "border border-border-strong bg-surface text-fg" },
  { label: "Human review when unsure", tone: "border border-human-border bg-human-soft text-fg" },
  { label: "Logged outcome", tone: "bg-fg text-bg" },
];

/** Small-screen version of the hero diagram: the same flow as a compact chain. */
export function HeroDiagramCompact() {
  return (
    <ol className="flex flex-col gap-2" aria-label="Illustrative automation workflow">
      {COMPACT_STEPS.map((step, index) => (
        <li key={step.label} className="flex items-center gap-3">
          <span aria-hidden="true" className="w-6 text-xs font-semibold text-fg-subtle">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className={`rounded-md px-3 py-2 text-sm font-medium ${step.tone}`}>{step.label}</span>
        </li>
      ))}
    </ol>
  );
}
