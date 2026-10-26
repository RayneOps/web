/**
 * Shared visual template for route-specific Open Graph images, reusing the
 * same mark and background treatment as the site-wide opengraph-image so
 * every shared link looks consistent while still being content-specific.
 */
const LOGO_MARK = (
  <svg width="64" height="64" viewBox="0 0 64 64">
    <rect x="16" y="12" width="12" height="40" rx="3" fill="#F5F7FB" />
    <path
      fillRule="evenodd"
      fill="#F5F7FB"
      d="M16 12 H40 C46.6 12 52 17.4 52 24 C52 30.6 46.6 36 40 36 H24 V12 Z M28 19 H40 C42.76 19 45 21.24 45 24 C45 26.76 42.76 29 40 29 H28 Z"
    />
    <path d="M24 36 L34 36 L50 52 L38 52 Z" fill="#F5F7FB" />
    <circle cx="40" cy="24" r="4.5" fill="#39D5C0" />
  </svg>
);

export function OgImageContent({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px",
        background: "#0B1220",
        backgroundImage:
          "linear-gradient(135deg, #0B1220 0%, #101b30 60%, #0B1220 100%)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        {LOGO_MARK}
        <span
          style={{
            fontSize: 28,
            color: "#39D5C0",
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: 2,
          }}
        >
          {eyebrow}
        </span>
      </div>
      <div
        style={{
          marginTop: 40,
          fontSize: 56,
          lineHeight: 1.15,
          color: "#F5F7FB",
          fontWeight: 600,
          maxWidth: 1000,
        }}
      >
        {title}
      </div>
      <div
        style={{
          marginTop: 24,
          fontSize: 26,
          color: "#9AA7BD",
          maxWidth: 900,
        }}
      >
        {description}
      </div>
    </div>
  );
}
