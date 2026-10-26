import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";

import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { ThemeProvider } from "@/components/layout/theme-provider";

import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "RayneOps — Engineering Intelligence. Automating Possibilities.",
    template: "%s | RayneOps",
  },
  description:
    "RayneOps builds intelligent software, autonomous AI agents, and automation solutions for individuals, founders, and organizations.",
  openGraph: {
    type: "website",
    siteName: "RayneOps",
    title: "RayneOps — Engineering Intelligence. Automating Possibilities.",
    description:
      "RayneOps builds intelligent software, autonomous AI agents, and automation solutions for individuals, founders, and organizations.",
  },
  twitter: {
    card: "summary_large_image",
    title: "RayneOps — Engineering Intelligence. Automating Possibilities.",
    description:
      "RayneOps builds intelligent software, autonomous AI agents, and automation solutions for individuals, founders, and organizations.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-fg"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
