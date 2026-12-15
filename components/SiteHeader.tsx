"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button, CommandMenu, Menu, MenuItem, MenuSeparator, useToast, type CommandItem } from "@keystone-ui/ui";
import { PROJECTS, SITE, WRITING } from "@/content/site";
import { useAppearance, type Theme } from "./appearance";

const THEMES: Record<Theme, string> = { system: "System", light: "Light", dark: "Dark" };

export function SiteHeader() {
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
      group: "Case studies",
      label: `Read ${p.title}`,
      keywords: [p.kind, "case study", "project"],
      onSelect: () => router.push(`/work/${p.slug}/`),
    })),
    { id: "about", group: "Go to", label: "Go to About", keywords: ["bio", "contact"], onSelect: () => router.push("/about/") },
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
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" className="site-header__name">
          {SITE.name}
        </Link>
        <nav aria-label="Main" className="site-header__nav">
          <Link href="/#work">Work</Link>
          <Link href="/#writing">Writing</Link>
          <Link href="/about/">About</Link>
        </nav>
        <div className="site-header__tools">
          <Button variant="ghost" size="sm" onClick={() => setOpen(true)} aria-keyshortcuts="Control+K Meta+K">
            Search <kbd>{mod} K</kbd>
          </Button>
          <Menu align="end" trigger={<Button variant="ghost" size="sm">Theme: {THEMES[theme]}</Button>}>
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
      </div>
      <CommandMenu
        open={open}
        onOpenChange={setOpen}
        items={items}
        label="Search the site"
        placeholder="Search pages, writing and settings…"
        emptyText="Nothing matches. Try a project name."
      />
    </header>
  );
}
