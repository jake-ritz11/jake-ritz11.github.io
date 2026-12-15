import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { ToastProvider } from "@keystone-ui/ui";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "@keystone-ui/tokens/tokens.css";
import "@keystone-ui/ui/styles.css";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SITE } from "@/content/site";

export const metadata: Metadata = {
  title: { default: `${SITE.name}, design engineer`, template: `%s · ${SITE.name}` },
  description:
    "Jake Ritz is a design engineer. Case studies: the Keystone design system, an interface for working with a coding agent, the game Derby Creek, and a card collection app.",
  metadataBase: new URL("https://jake-ritz11.github.io"),
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfaf8" },
    { media: "(prefers-color-scheme: dark)", color: "#141312" },
  ],
};

// Runs before the first paint, so a saved theme never flashes the other one first.
const THEME_SCRIPT = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t);var c=localStorage.getItem("contrast");if(c==="more")document.documentElement.setAttribute("data-contrast","more")}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The theme script sets data-theme on <html> before React hydrates.
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <ToastProvider>
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <SiteHeader />
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <SiteFooter />
        </ToastProvider>
      </body>
    </html>
  );
}
