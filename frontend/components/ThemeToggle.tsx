"use client";

import { useTheme } from "./ThemeProvider";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="px-3 py-1 rounded border text-sm
                 bg-white text-gray-900
                 dark:bg-gray-800 dark:text-gray-100 dark:border-gray-700"
    >
      {theme === "dark" ? "الوضع النهاري" : "الوضع الليلي"}
    </button>
  );
}
