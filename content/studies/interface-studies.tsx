import { Figure, ThemedImage } from "@/components/media";
import { STUDIES_REPO, STUDIES_SITE } from "@/content/site";

export function InterfaceStudies() {
  return (
    <>
      <Figure wide>
        <ThemedImage
          light="/media/ris-studies-light.webp"
          dark="/media/ris-studies-dark.webp"
          alt="The studies site: the heading Interface studies, filters for layout, motion, interaction and data, and the first two studies, a resizable project card and an easing curve."
          width={2000}
          height={1125}
          priority
        />
      </Figure>
      <p>
        At work I build tools people use to build other tools, and a lot of the interesting problems show up in the spaces
        between components. I wanted a place to pull those questions out of a big application and make them easy to try, so I
        built twelve studies around one fictional project tracker, Summit.
      </p>

      <h2>Twelve studies</h2>
      <p>
        Each study asks one question and lets you try the answer: resize one project card through five layouts, reverse a
        drawer before it finishes opening, or delay a task to see which dependencies move.
      </p>
      <Figure wide>
        <ThemedImage
          light="/media/ris-card-light.webp"
          dark="/media/ris-card-dark.webp"
          alt="The responsive layouts study: one project card in a resizable frame, with Sidebar, Grid, Phone, List and Dashboard presets above it."
          width={2000}
          height={1125}
        />
      </Figure>

      <h2>Summit workspace</h2>
      <p>
        The workspace brings the interactions together with editable sample data. Edits and preferences are saved in the
        browser.
      </p>
      <Figure wide>
        <ThemedImage
          light="/media/ris-workspace-light.webp"
          dark="/media/ris-workspace-dark.webp"
          alt="The Summit workspace: a sidebar of projects beside the overview, its project cards showing their task counts."
          width={2000}
          height={1125}
        />
      </Figure>

      <h2>How it&apos;s built</h2>
      <p>
        Plain HTML, CSS and JavaScript modules, with no build step. CSS handles the layout, transitions and keyframes;
        JavaScript runs the examples and calculates the chart values. The studies read their own CSS at runtime to show the
        rules behind each example. It takes inspiration from Emil Kowalski&apos;s interaction comparisons and Ahmad
        Shadeed&apos;s interactive guides.
      </p>

      <p className="case__links">
        <a href={`${STUDIES_SITE}#studies`}>Open the studies</a> · <a href={`${STUDIES_SITE}#workspace`}>Try Summit</a> ·{" "}
        <a href={STUDIES_REPO}>Source</a>
      </p>
    </>
  );
}
