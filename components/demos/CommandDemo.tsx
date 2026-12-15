"use client";

import { Button, CommandMenu, useToast, type CommandItem } from "@keystone-ui/ui";
import { useState } from "react";

/** Keystone's command menu with a handful of made-up commands; choosing one shows a toast. */
export function CommandDemo() {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const run = (label: string) => () => toast({ title: label, description: "From the command menu demo." });

  const items: CommandItem[] = [
    { id: "new", group: "Tasks", label: "New task", shortcut: ["N"], onSelect: run("New task") },
    { id: "assign", group: "Tasks", label: "Assign to me", shortcut: ["I"], onSelect: run("Assign to me") },
    { id: "density", group: "View", label: "Toggle compact rows", onSelect: run("Toggle compact rows") },
    { id: "help", group: "Help", label: "Keyboard shortcuts", shortcut: ["?"], onSelect: run("Keyboard shortcuts") },
  ];

  return (
    <div className="demo">
      <div>
        <Button variant="secondary" onClick={() => setOpen(true)}>
          Open the command menu
        </Button>
      </div>
      <CommandMenu
        open={open}
        onOpenChange={setOpen}
        items={items}
        label="Demo commands"
        placeholder="Type a command…"
        emptyText="No command by that name."
      />
    </div>
  );
}
