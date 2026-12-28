"use client";

import { Button } from "@/components/ui/button";
import { MoonIcon, SunIcon } from "@radix-ui/react-icons";
import { useTheme } from "next-themes";
import { flushSync } from "react-dom";

export default function ModeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  function toggle() {
    const next = resolvedTheme === "dark" ? "light" : "dark";
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || !document.startViewTransition) {
      setTheme(next);
      return;
    }

    // Crossfade the whole page so every surface changes together.
    document.startViewTransition(() => flushSync(() => setTheme(next)));
  }

  return (
    <Button variant="ghost" size="icon" className="rounded-full" aria-label="Toggle color theme" title="Toggle color theme" onClick={toggle}>
      <SunIcon aria-hidden="true" className="scale-100 dark:scale-0" />
      <MoonIcon aria-hidden="true" className="absolute scale-0 dark:scale-100" />
    </Button>
  );
}
