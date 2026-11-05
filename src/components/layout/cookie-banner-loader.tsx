"use client";

import dynamic from "next/dynamic";

// The banner renders nothing until a choice is needed, so loading it after hydration keeps it off the critical path.
const CookieBanner = dynamic(() => import("./cookie-banner").then((m) => m.CookieBanner), { ssr: false });

export function CookieBannerLoader() {
  return <CookieBanner />;
}
