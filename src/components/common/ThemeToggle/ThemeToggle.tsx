"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Moon, SunDim } from "phosphor-react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  const isDark = resolvedTheme === "dark";

  return (
    <button
      id="theme-toggle"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="bg-neutral-700/50 text-[10px] text-neutral-300 py-1 px-2 rounded-2xl flex flex-row items-center gap-1 fixed bottom-7 left-5 z-50"
    >
      {isDark ? (
        <div className="flex gap-1 items-center">
          Claro <SunDim size={20} />
        </div>
      ) : (
        <div className="flex gap-1 items-center">
          Escuro
          <Moon size={20} />
        </div>
      )}
    </button>
  );
}
