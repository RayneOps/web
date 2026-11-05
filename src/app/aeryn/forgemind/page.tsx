import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { VentureDetail } from "@/components/marketing/venture-detail";
import { AERYN_NAME, forgemind } from "@/lib/data/ventures";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { webPageSchema } from "@/lib/seo/schema";

export const metadata: Metadata = buildPageMetadata({
  title: `${forgemind.name} — Aerial Robotics Engineering Software`,
  description: forgemind.shortDescription,
  path: "/aeryn/forgemind",
});

export default function ForgeMindPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          name: forgemind.name,
          description: forgemind.shortDescription,
          path: "/aeryn/forgemind",
        })}
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: AERYN_NAME, href: "/aeryn" },
          { label: forgemind.name },
        ]}
      />
      <VentureDetail venture={forgemind} />
    </>
  );
}
