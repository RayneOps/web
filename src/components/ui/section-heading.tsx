import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  level = 2,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  level?: 1 | 2;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent">
          {eyebrow}
        </p>
      ) : null}
      {level === 1 ? (
        <h1 className="balance-text mt-3 font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
          {title}
        </h1>
      ) : (
        <h2 className="balance-text mt-3 font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
          {title}
        </h2>
      )}
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-fg-muted">
          {description}
        </p>
      ) : null}
    </div>
  );
}
