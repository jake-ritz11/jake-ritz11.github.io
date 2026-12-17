import { SITE } from "@/content/site";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./icons";

export function SiteFooter() {
  return (
    <footer className="site-footer" aria-labelledby="connect-title">
      <div className="site-footer__inner wrap">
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
        </div>
        <p className="site-footer__credit">
          Name set in Nexa Bold by{" "}
          <a href="https://www.fontfabric.com/">Fontfabric</a>.
        </p>
      </div>
    </footer>
  );
}
