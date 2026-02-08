"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/context/theme-context";
import { cn } from "@/lib/utils";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={cn(
        "relative p-2.5 rounded-xl transition-all duration-500 ease-in-out",
        "bg-card border border-border",
        "active:scale-90 select-none outline-none group overflow-hidden",
        "shadow-sm hover:shadow-md hover:border-indigo-400/50"
      )}
      aria-label="Toggle Theme"
    >
      <div className="relative w-5 h-5 flex items-center justify-center">
        {/* Sun Icon: Rotates and fades out in Dark Mode */}
        <Sun 
          className={cn(
            "w-5 h-5 transition-all duration-500 absolute",
            theme === "light" 
              ? "rotate-0 scale-100 opacity-100 text-amber-500" 
              : "rotate-90 scale-0 opacity-0"
          )} 
        />
        
        {/* Moon Icon: Rotates and fades in from -90deg in Dark Mode */}
        <Moon 
          className={cn(
            "w-5 h-5 transition-all duration-500 absolute",
            theme === "dark" 
              ? "rotate-0 scale-100 opacity-100 text-indigo-400" 
              : "-rotate-90 scale-0 opacity-0"
          )} 
        />
      </div>

      {/* Hover Background Glow */}
      <div className="absolute inset-0 bg-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </button>
  );
}