"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button, CommandMenu, Menu, MenuItem, MenuSeparator, useToast, type CommandItem } from "@keystone-ui/ui";
import { PROJECTS, SITE, WRITING } from "@/content/site";
import { useAppearance, type Theme } from "./appearance";
import { SearchIcon, ThemeIcon } from "./icons";

const THEMES: Record<Theme, string> = { system: "System", light: "Light", dark: "Dark" };

/** Search (Ctrl+K anywhere) and the theme menu, at the right of the header. */
export function SiteTools() {
  const router = useRouter();
  const { toast } = useToast();
  const { theme, setTheme, contrast, setContrast } = useAppearance();
  const [open, setOpen] = useState(false);
  const [mod, setMod] = useState("Ctrl");

  useEffect(() => {
    setMod(/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘" : "Ctrl");
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      toast({ title: "Email copied", description: SITE.email, tone: "success" });
    } catch {
      window.location.href = `mailto:${SITE.email}`;
    }
  };

  const items: CommandItem[] = [
    { id: "home", group: "Go to", label: "Go to the home page", onSelect: () => router.push("/") },
    ...PROJECTS.map((p) => ({
      id: `work-${p.slug}`,
      group: "Projects",
      label: `Read ${p.title}`,
      keywords: [p.kind, "case study", "project"],
      onSelect: () => router.push(`/work/${p.slug}/`),
    })),
    ...WRITING.map((w, i) => ({
      id: `writing-${i}`,
      group: "Writing",
      label: `Open ${w.title}`,
      keywords: ["article", "essay"],
      onSelect: () => window.open(w.href, "_blank", "noopener"),
    })),
    { id: "email", group: "Contact", label: "Copy my email address", keywords: ["mail", "contact"], onSelect: copyEmail },
    { id: "github", group: "Contact", label: "Open GitHub", onSelect: () => window.open(SITE.github, "_blank", "noopener") },
    { id: "linkedin", group: "Contact", label: "Open LinkedIn", onSelect: () => window.open(SITE.linkedin, "_blank", "noopener") },
    ...(Object.keys(THEMES) as Theme[]).map((t) => ({
      id: `theme-${t}`,
      group: "Appearance",
      label: `Use the ${THEMES[t].toLowerCase()} theme`,
      keywords: ["theme", "dark", "light", "appearance"],
      disabled: theme === t,
      onSelect: () => setTheme(t),
    })),
    {
      id: "contrast",
      group: "Appearance",
      label: contrast ? "Turn high contrast off" : "Turn high contrast on",
      keywords: ["contrast", "accessibility", "appearance"],
      onSelect: () => setContrast(!contrast),
    },
  ];

  return (
    <div className="site-tools">
        <div className="site-tools__buttons">
          <Button
            variant="ghost"
            size="sm"
            className="site-tools__icon"
            onClick={() => setOpen(true)}
            aria-label="Search"
            aria-keyshortcuts="Control+K Meta+K"
            title={`Search (${mod} K)`}
          >
            <SearchIcon />
          </Button>
          <Menu
            align="end"
            trigger={
              <Button variant="ghost" size="sm" className="site-tools__icon" title="Theme" aria-label={`Theme: ${THEMES[theme]}`}>
                <ThemeIcon />
              </Button>
            }
          >
            {(Object.keys(THEMES) as Theme[]).map((t) => (
              <MenuItem key={t} onClick={() => setTheme(t)} aria-current={theme === t ? "true" : undefined}>
                {THEMES[t]}
                {theme === t ? <span className="visually-hidden"> (current)</span> : null}
              </MenuItem>
            ))}
            <MenuSeparator />
            <MenuItem onClick={() => setContrast(!contrast)}>{contrast ? "High contrast: on" : "High contrast: off"}</MenuItem>
          </Menu>
        </div>
      <CommandMenu
        open={open}
        onOpenChange={setOpen}
        items={items}
        label="Search the site"
        placeholder="Search pages, writing and settings…"
        emptyText="Nothing matches. Try a project name."
      />
    </div>
  );
}
