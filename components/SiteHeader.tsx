"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE } from "@/content/site";

/** The way home from inner pages: just the name, in the page's column. The home page has its own heading. */
export function SiteHeader() {
  const pathname = usePathname();
  if (pathname === "/") return null;
  return (
    <header className="site-header">
      <Link href="/" className="site-header__name">
        {SITE.name}
      </Link>
    </header>
  );
}
