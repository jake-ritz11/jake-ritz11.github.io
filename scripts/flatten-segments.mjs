/**
 * Next 16's static export writes each route segment's prefetch data as nested folders
 * (`about/__next.about/__PAGE__.txt`), but the client router asks for one dotted file name
 * (`about/__next.about.__PAGE__.txt`). A static host can't rewrite between the two, so every
 * prefetch 404s. This copies each nested file to the dotted name next to it.
 */
import { copyFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const OUT = join(import.meta.dirname, "..", "out");
let copied = 0;

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (!statSync(path).isDirectory()) continue;
    if (name.startsWith("__next.")) flatten(dir, path);
    else if (name !== "_next") walk(path);
  }
}

/** Copies every file under `segment` to `<parent>/<segment>.<sub>.<file>`. */
function flatten(parent, segment) {
  const visit = (dir) => {
    for (const name of readdirSync(dir)) {
      const path = join(dir, name);
      if (statSync(path).isDirectory()) visit(path);
      else {
        const dotted = relative(parent, path).split(sep).join(".");
        copyFileSync(path, join(parent, dotted));
        copied++;
      }
    }
  };
  visit(segment);
}

walk(OUT);
console.log(`flatten-segments: copied ${copied} prefetch files`);
