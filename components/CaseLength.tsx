"use client";

import { SegmentedControl } from "@keystone-ui/ui";
import { useEffect, useState, type ReactNode } from "react";

type Length = "default" | "long";
const KEY = "caseLength";

/** A case study in two lengths. The reader's pick carries over to the other case studies. */
export function CaseLength({ short, long }: { short: ReactNode; long: ReactNode }) {
  const [length, setLength] = useState<Length>("default");

  useEffect(() => {
    if (localStorage.getItem(KEY) === "long") setLength("long");
  }, []);

  const choose = (value: string) => {
    const next: Length = value === "long" ? "long" : "default";
    setLength(next);
    localStorage.setItem(KEY, next);
  };

  return (
    <>
      <div className="case__length">
        <SegmentedControl
          aria-label="Case study length"
          size="sm"
          value={length}
          onValueChange={choose}
          options={[
            { value: "default", label: "Default" },
            { value: "long", label: "Long" },
          ]}
        />
      </div>
      <div className="prose">{length === "long" ? long : short}</div>
    </>
  );
}
