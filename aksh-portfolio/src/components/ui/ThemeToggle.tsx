"use client";
import { useEffect, useState } from "react";
export default function ThemeToggle() {
  const [light, setLight] = useState(false);
  useEffect(() => {
    try {
      const saved = localStorage.getItem("theme") === "light";
      setLight(saved);
      document.documentElement.dataset.theme = saved ? "light" : "dark";
    } catch {
      /* Storage may be unavailable. */
    }
  }, []);
  function toggle() {
    const next = !light;
    setLight(next);
    document.documentElement.dataset.theme = next ? "light" : "dark";
    try {
      localStorage.setItem("theme", next ? "light" : "dark");
    } catch {
      /* Theme still works for this visit. */
    }
  }
  return (
    <button
      className="theme-toggle"
      onClick={toggle}
      aria-label={`Switch to ${light ? "dark" : "light"} mode`}
      title={`Switch to ${light ? "dark" : "light"} mode`}
    >
      {light ? "◐" : "◑"}
    </button>
  );
}
