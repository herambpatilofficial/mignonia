"use client";

import { useEffect, useState } from "react";
import { MoonIcon, SunIcon } from "@/components/Icons";

type Theme = "light" | "dark";

const STORAGE_KEY = "mignonia-theme";

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;

  try {
    window.localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Storage can be unavailable in private or restricted browsing modes.
  }

  const meta = document.querySelector<HTMLMetaElement>(
    'meta[name="theme-color"]',
  );
  if (meta) meta.content = theme === "dark" ? "#0D0D0F" : "#FAFAFA";
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const current =
      document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    setTheme(current);
  }, []);

  const choose = (next: Theme) => {
    setTheme(next);
    applyTheme(next);
  };

  return (
    <div className="theme-toggle" role="group" aria-label="Color theme">
      <button
        type="button"
        className="theme-option"
        data-theme-option="light"
        aria-pressed={theme === "light"}
        title="Use light theme"
        onClick={() => choose("light")}
      >
        <SunIcon />
        <span>Light</span>
      </button>
      <button
        type="button"
        className="theme-option"
        data-theme-option="dark"
        aria-pressed={theme === "dark"}
        title="Use dark theme"
        onClick={() => choose("dark")}
      >
        <MoonIcon />
        <span>Dark</span>
      </button>
    </div>
  );
}
