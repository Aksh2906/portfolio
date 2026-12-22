"use client";
import { FormEvent, useEffect, useRef, useState } from "react";
import { CURRENT_ROLES, NAV_ITEMS, PERSONAL, PROJECTS } from "@/lib/data";
type Entry = {
  command: string;
  output: string;
  link?: string;
  label?: string;
  sectionId?: string;
};
export default function Terminal() {
  const [value, setValue] = useState("");
  const [entries, setEntries] = useState<Entry[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const input = useRef<HTMLInputElement>(null);
  // Scroll after the new output is rendered so its height is accounted for.
  useEffect(() => {
    const sectionId = entries[entries.length - 1]?.sectionId;
    if (!sectionId) return;
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }, [entries]);
  function run(raw: string) {
    const command = raw.trim();
    if (!command) return;
    setValue("");
    setHistory((old) => [...old, command]);
    setHistoryIndex(-1);
    const normalized = command.toLowerCase().replace(/\s+/g, " ");
    if (normalized === "clear") {
      setEntries([]);
      return;
    }
    let entry: Entry = { command, output: "" };
    if (normalized === "help")
      entry.output =
        "whoami · projects · experience · skills · education · contact · resume · github · clear\nNavigate with: cd projects (or any section). ↑ / ↓ for command history.";
    else if (normalized === "whoami" || normalized === "neofetch")
      entry.output = `${PERSONAL.name} — Computer Engineering, DTU ’29.\n${CURRENT_ROLES.map((job) => job.role + " @ " + job.shortName).join("\n")}\n${PERSONAL.tagline}`;
    else if (normalized === "ls" || normalized === "ls -la")
      entry.output = NAV_ITEMS.map((item) => item.file).join("   ");
    else if (["resume", "open resume", "open resume.pdf"].includes(normalized))
      entry = {
        command,
        output: "Latest résumé ready.",
        link: PERSONAL.resume,
        label: "Open résumé PDF ↗",
      };
    else if (["github", "open github"].includes(normalized))
      entry = {
        command,
        output: "Source code lives here.",
        link: PERSONAL.github,
        label: "Visit GitHub ↗",
      };
    else {
      const target = normalized.replace(/^cd /, "").replace(/\/$/, "");
      const section = NAV_ITEMS.find(
        (item) =>
          item.id === target ||
          item.label === target ||
          item.file.toLowerCase() === target,
      );
      if (section) {
        entry.output =
          section.id === "projects"
            ? PROJECTS.map((p) => p.title).join(" · ")
            : `Opening ${section.label}.`;
        if (section.id === "contact") entry.output = PERSONAL.email;
        entry.sectionId = section.id;
      } else
        entry.output = `Command not found: ${command}. Type help for available commands.`;
    }
    setEntries((old) => [...old.slice(-19), entry]);
  }
  function submit(event: FormEvent) {
    event.preventDefault();
    run(value);
  }
  return (
    <div className="interactive-terminal">
      <div className="terminal-hint">
        <span>TRY THE TERMINAL</span>
        <button
          onClick={() => {
            run("help");
            input.current?.focus();
          }}
        >
          type <strong>help</strong> to get started <span>↵</span>
        </button>
      </div>
      {entries.length > 0 && (
        <div
          className="terminal-output"
          role="log"
          aria-label="Terminal output"
          aria-live="polite"
        >
          {entries.map((entry, index) => (
            <div className="terminal-entry" key={index}>
              <p>
                <span className="accent">❯</span> {entry.command}
              </p>
              <p className="terminal-answer">{entry.output}</p>
              {entry.link && (
                <a href={entry.link} target="_blank" rel="noopener noreferrer">
                  {entry.label}
                </a>
              )}
            </div>
          ))}
        </div>
      )}
      <form onSubmit={submit} className="terminal-input-row">
        <label htmlFor="terminal-command">
          <span className="accent">visitor</span>
          <span className="muted">@aksh</span> <span className="accent">~</span>{" "}
          $
        </label>
        <input
          ref={input}
          id="terminal-command"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="help"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-label="Terminal command"
          onKeyDown={(e) => {
            if (e.key === "ArrowUp" || e.key === "ArrowDown") {
              e.preventDefault();
              const next =
                e.key === "ArrowUp"
                  ? Math.min(historyIndex + 1, history.length - 1)
                  : Math.max(historyIndex - 1, -1);
              setHistoryIndex(next);
              setValue(
                next < 0 ? "" : history[history.length - 1 - next] || "",
              );
            }
          }}
        />
        <button type="submit" aria-label="Run command">
          ↵
        </button>
      </form>
    </div>
  );
}
