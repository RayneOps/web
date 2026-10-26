import Link from "next/link";

import { Logo } from "@/components/marketing/logo";
import { Button } from "@/components/ui/button";
import { primaryNav } from "@/lib/data/nav";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ThemeSwitcher } from "@/components/layout/theme-switcher";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between">
        <Link href="/" aria-label="RayneOps home">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {primaryNav.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm font-medium text-fg-muted transition-colors hover:text-fg"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <ThemeSwitcher className="hidden sm:flex" />
          <Button href="/contact" size="sm" className="hidden sm:inline-flex">
            Work With Us
          </Button>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
