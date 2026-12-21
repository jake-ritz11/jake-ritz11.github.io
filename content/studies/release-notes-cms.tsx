import { Figure, ThemedImage } from "@/components/media";
import { RELEASE_NOTES_REPO, RELEASE_NOTES_SITE, STUDIES_SITE } from "@/content/site";

export function ReleaseNotesCms() {
  return (
    <>
      <Figure wide>
        <ThemedImage
          light="/media/rn-list-light.webp"
          dark="/media/rn-list-dark.webp"
          alt="The release notes site: kind filters with counts, a search field and an Applies to menu above the newest release, 2.1.352, with its fixes listed beside a timeline."
          width={2000}
          height={1125}
          priority
        />
      </Figure>
      <p>
        I took Claude Code&apos;s public changelog, modeled it in Sanity, a headless CMS, and built a Next.js site that
        reads from it. Every release is there, 464 of them with 12,475 changes, dated from npm.
      </p>

      <h2>The content model</h2>
      <p>
        The changelog is one long Markdown file. I parse it into releases, and each change gets a kind (added, fixed and
        so on), the surface it applies to, the issues it cites and the version a regression came from. The changes live
        inside their release instead of as documents of their own: there are about 12,500 of them, and Sanity&apos;s free
        plan stops at 10,000 documents.
      </p>

      <h2>Publishing</h2>
      <p>
        The Studio sits in the same app, with the live site beside the editor, so clicking a note opens it for editing.
        Drafts can be previewed before they go out. When a release is published, a webhook clears the cached pages, and
        the list, the release page and the RSS feed show the change within seconds.
      </p>

      <h2>Finding a change</h2>
      <p>
        Every filter shows how many changes it would give before you pick it, counted with the other filters applied.
        The &quot;Applies to&quot; menu and the loading states come from my{" "}
        <a href={`${STUDIES_SITE}#studies`}>interface studies</a>: the search works before the data arrives, and a slow
        change turns the list&apos;s own text into placeholders only after 150 ms, so a fast one never flashes. The
        repo&apos;s design doc checks the site against the studies&apos; rules one by one.
      </p>

      <p className="case__links">
        <a href={RELEASE_NOTES_SITE}>Live site</a> · <a href={RELEASE_NOTES_REPO}>Source</a> ·{" "}
        <a href={`${RELEASE_NOTES_REPO}/blob/main/DESIGN.md`}>Design doc</a>
      </p>
    </>
  );
}
