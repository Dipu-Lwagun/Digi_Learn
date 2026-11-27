import React from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../constents/ThemeContext"

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        theme === "dark"
          ? "Switch to light mode"
          : "Switch to dark mode"
      }
      className="flex items-center justify-center
      w-10 h-10 rounded-full
      bg-section text-heading
      border border-border
      hover:scale-110
      transition-all duration-300
      cursor-pointer"
    >
      {theme === "dark" ? (
        <Sun size={20} className="text-subheading" />
      ) : (
        <Moon size={20} className="text-primary" />
      )}
    </button>
  );
};

export default ThemeToggle;