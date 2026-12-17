import Link from "next/link";
import { RitzMark } from "./icons";
import { SiteTools } from "./SiteTools";

/** The ritz mark on the left, all in orange, the home page's sections and the tools on the right. */
export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner wrap">
        <Link href="/" className="site-header__mark">
          <RitzMark />
          ritz
        </Link>
        <nav className="site-header__nav" aria-label="Sections">
          <Link href="/#work">Projects</Link>
          <Link href="/#writing">Writing</Link>
          <Link href="/#now">Now</Link>
        </nav>
        <SiteTools />
      </div>
    </header>
  );
}
