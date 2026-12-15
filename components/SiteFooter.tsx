import { SITE } from "@/content/site";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./icons";
import { SiteTools } from "./SiteTools";

export function SiteFooter() {
  return (
    <footer className="site-footer" aria-labelledby="connect-title">
      <div className="site-footer__inner">
        <h2 id="connect-title" className="site-footer__title">
          Connect
        </h2>
        <div className="site-footer__row">
          <ul className="connect">
            <li>
              <a href={`mailto:${SITE.email}`}>
                <MailIcon />
                Email
              </a>
            </li>
            <li>
              <a href={SITE.github}>
                <GitHubIcon />
                GitHub
              </a>
            </li>
            <li>
              <a href={SITE.linkedin}>
                <LinkedInIcon />
                LinkedIn
              </a>
            </li>
          </ul>
          <SiteTools />
        </div>
      </div>
    </footer>
  );
}
