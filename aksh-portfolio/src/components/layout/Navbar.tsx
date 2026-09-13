"use client";
import { useEffect, useState } from "react";
import { NAV_ITEMS, PERSONAL } from "@/lib/data";
import ThemeToggle from "@/components/ui/ThemeToggle";
export default function Navbar() {
  const [active, setActive] = useState("about");
  useEffect(() => {
    let frame = 0;
    function updateActiveSection() {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      const current = NAV_ITEMS.filter((item) => {
        const el = document.getElementById(item.id);
        return (
          el &&
          el.getBoundingClientRect().top <=
            Math.max(160, window.innerHeight * 0.25)
        );
      }).pop();
      setActive(atBottom ? "contact" : (current?.id ?? "about"));
    }
    function onScroll() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateActiveSection);
    }
    updateActiveSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return (
    <>
      <header className="topbar">
        <a href="#about" className="brand" aria-label="Aksh Aggarwal home">
          <span className="brand-icon">&gt;_</span> aksh
          <span className="muted">@portfolio</span>
        </a>
        <div className="topbar-right">
          <span className="topbar-note">a work in progress, always.</span>
          <ThemeToggle />
          <a
            className="nav-resume"
            href={PERSONAL.resume}
            target="_blank"
            rel="noopener noreferrer"
          >
            résumé <span>↗</span>
          </a>
        </div>
      </header>
      <aside className="sidebar">
        <div className="explorer-label">
          EXPLORER <span>−</span>
        </div>
        <div className="directory">
          <span className="accent">⌄</span> portfolio
        </div>
        <nav aria-label="Main navigation">
          {NAV_ITEMS.map((item, i) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`file-link ${active === item.id ? "active" : ""}`}
              aria-current={active === item.id ? "location" : undefined}
            >
              <span className="file-index">
                {String(i + 1).padStart(2, "0")}
              </span>
              {item.file}
              <span className="file-indicator">·</span>
            </a>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <span className="status-dot" /> New Delhi, India
          <p>28.61° N / 77.21° E</p>
          <a href={PERSONAL.github} target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
          <a href={PERSONAL.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn ↗
          </a>
        </div>
      </aside>
    </>
  );
}
