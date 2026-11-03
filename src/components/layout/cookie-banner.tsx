"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";

import { Button } from "@/components/ui/button";
import { CONSENT_COOKIE, parseConsent, serializeConsent } from "@/lib/privacy/consent";

function readCookie(name: string): string | undefined {
  const match = document.cookie
    .split("; ")
    .find((entry) => entry.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.slice(name.length + 1)) : undefined;
}

function writeConsent(analytics: boolean) {
  const value = encodeURIComponent(serializeConsent(analytics));
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_COOKIE}=${value}; Path=/; Max-Age=${60 * 60 * 24 * 180}; SameSite=Lax${secure}`;
}

function subscribe() {
  return () => {};
}

function needsChoice(): boolean {
  try {
    return parseConsent(readCookie(CONSENT_COOKIE)) === null;
  } catch {
    return true;
  }
}

export function CookieBanner() {
  const initiallyNeeded = useSyncExternalStore(subscribe, needsChoice, () => false);
  const [dismissed, setDismissed] = useState(false);
  const visible = initiallyNeeded && !dismissed;

  if (!visible) return null;

  function choose(analytics: boolean) {
    try {
      writeConsent(analytics);
    } catch {
      // Cookies blocked: the choice cannot persist, so hide the banner for this page view only.
    }
    setDismissed(true);
  }

  return (
    <section
      aria-labelledby="cookie-banner-title"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-3xl rounded-2xl border border-border-strong bg-surface p-5 shadow-md sm:inset-x-6 sm:bottom-6"
    >
      <h2 id="cookie-banner-title" className="font-display text-base font-semibold text-fg">
        Your privacy choices
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-fg-muted">
        We use strictly necessary cookies to run this site. With your permission we also use
        optional analytics to understand which pages are useful. Analytics stay off unless you accept.{" "}
        <Link href="/cookies" className="text-accent underline underline-offset-2">
          Cookie Policy
        </Link>
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Button size="sm" onClick={() => choose(true)}>
          Accept analytics
        </Button>
        <Button size="sm" variant="secondary" onClick={() => choose(false)}>
          Necessary only
        </Button>
      </div>
    </section>
  );
}
