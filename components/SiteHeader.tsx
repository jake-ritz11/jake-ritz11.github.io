import Link from "next/link";
import { RitzLogo } from "./icons";
import { SiteTools } from "./SiteTools";

/** The Ritz Studios logo on the left in orange, the home page's sections and the tools on the right. */
export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner wrap">
        <Link href="/" className="site-header__mark" aria-label="Ritz, home">
          <RitzLogo />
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
