import { SITE } from "@/content/site";
import { SiteTools } from "./SiteTools";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <p>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <span aria-hidden="true"> · </span>
          <a href={SITE.github}>GitHub</a>
          <span aria-hidden="true"> · </span>
          <a href={SITE.linkedin}>LinkedIn</a>
        </p>
        <SiteTools />
        <p className="muted">
          Built with <a href="https://github.com/jake-ritz11/keystone">Keystone</a>, my design system.{" "}
          <a href={SITE.source}>Source for this site</a>.
        </p>
      </div>
    </footer>
  );
}
