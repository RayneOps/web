import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "RayneOps: Agentic AI, Automation & GTM Engineering";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0B1020",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <svg width="72" height="72" viewBox="0 0 64 64">
            <rect x="16" y="12" width="12" height="40" rx="3" fill="#F6F8FC" />
            <path
              fillRule="evenodd"
              fill="#F6F8FC"
              d="M16 12 H40 C46.6 12 52 17.4 52 24 C52 30.6 46.6 36 40 36 H24 V12 Z M28 19 H40 C42.76 19 45 21.24 45 24 C45 26.76 42.76 29 40 29 H28 Z"
            />
            <path d="M24 36 L34 36 L50 52 L38 52 Z" fill="#F6F8FC" />
            <circle cx="40" cy="24" r="4.5" fill="#23C8B5" />
          </svg>
          <span style={{ fontSize: 44, color: "#F6F8FC", fontWeight: 600 }}>RayneOps</span>
        </div>
        <div style={{ marginTop: 48, fontSize: 58, lineHeight: 1.15, color: "#F6F8FC", fontWeight: 600, maxWidth: 1000 }}>
          Agentic AI, Automation &amp; GTM Engineering
        </div>
        <div style={{ marginTop: 28, fontSize: 30, color: "#A3AFC4" }}>Intelligent systems for business growth.</div>
      </div>
    ),
    size,
  );
}
