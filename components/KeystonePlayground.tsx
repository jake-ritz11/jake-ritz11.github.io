"use client";

import { Badge, Button, Menu, MenuItem, MenuSeparator, SegmentedControl, useToast } from "@keystone-ui/ui";
import { useState } from "react";

const RANGES = { day: "Day", week: "Week", month: "Month" } as const;
type Range = keyof typeof RANGES;

/** A few working Keystone components: a segmented control, buttons and a menu, each answering with a toast. */
export function KeystonePlayground() {
  const [range, setRange] = useState<Range>("week");
  const { toast } = useToast();
  const say = (title: string) => () => toast({ title, description: `${RANGES[range]} view` });

  return (
    <div className="playground" role="group" aria-label="Keystone components you can try">
      <SegmentedControl
        aria-label="Date range"
        size="sm"
        value={range}
        onValueChange={(v) => setRange(v as Range)}
        options={(Object.keys(RANGES) as Range[]).map((value) => ({ value, label: RANGES[value] }))}
      />
      <div className="playground__row">
        <Button size="sm" onClick={say("Saved")}>
          Save
        </Button>
        <Button size="sm" variant="secondary" onClick={say("Cancelled")}>
          Cancel
        </Button>
        <Menu trigger={<Button size="sm" variant="ghost">More</Button>}>
          <MenuItem onClick={say("Duplicated")}>Duplicate</MenuItem>
          <MenuItem onClick={say("Archived")}>Archive</MenuItem>
          <MenuSeparator />
          <MenuItem onClick={say("Deleted")}>Delete</MenuItem>
        </Menu>
      </div>
      <div className="playground__row">
        <Badge tone="accent" dot>
          {RANGES[range]} view
        </Badge>
        <Badge>24 components</Badge>
      </div>
    </div>
  );
}
