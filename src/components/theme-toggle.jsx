import { useEffect, useState } from "react";
import { HiOutlineSun, HiMoon, HiDesktopComputer } from "react-icons/hi";

const themes = [
  { id: "system", label: "System", icon: HiDesktopComputer },
  { id: "light", label: "Light", icon: HiOutlineSun },
  { id: "dark", label: "Dark", icon: HiMoon },
];

const ThemeToggle = () => {
  const [theme, setTheme] = useState("system");

  useEffect(() => {
    const stored = localStorage.getItem("theme-mode") || "system";
    setTheme(stored);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const applyTheme = (mode) => {
      if (mode === "dark") {
        root.classList.add("dark");
      } else if (mode === "light") {
        root.classList.remove("dark");
      } else {
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        root.classList.toggle("dark", prefersDark);
      }
    };

    applyTheme(theme);
    localStorage.setItem("theme-mode", theme);

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = () => {
      if (theme === "system") applyTheme("system");
    };

    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, [theme]);

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-900/70 p-1 shadow-xl shadow-slate-950/40 backdrop-blur-xl">
      {themes.map((option) => {
        const Icon = option.icon;
        const active = theme === option.id;
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => setTheme(option.id)}
            aria-label={option.label}
            className={`relative inline-flex h-11 w-11 items-center justify-center rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-sky-400 ${
              active
                ? "bg-sky-500 text-white shadow-lg"
                : "text-slate-400 hover:bg-white/10 hover:text-white"
            }`}
          >
            <Icon className="h-5 w-5" />
          </button>
        );
      })}
    </div>
  );
};

export default ThemeToggle;
