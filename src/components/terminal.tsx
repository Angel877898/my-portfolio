"use client";

import { useEffect, useRef, useState } from "react";
import { education, experience, profile, skills } from "@/data/profile";

const commands: Record<string, () => string[]> = {
  help: () => ["Available: whoami, skills, experience, education, contact, sudo hire-me, clear"],
  whoami: () => [`${profile.name}, ${profile.title}`, profile.tagline],
  skills: () => skills.map((s) => `${s.group}: ${s.items.join(", ")}`),
  experience: () => experience.map((j) => `${j.period}  ${j.company}`),
  education: () => [education.degree, education.school, education.languages],
  contact: () => [profile.email, profile.github, profile.linkedin],
  "sudo hire-me": () => ["[sudo] permission granted.", `Next step: write to ${profile.email}`],
};

const shortcuts = ["whoami", "skills", "experience", "sudo hire-me"];

type Entry = { command: string; output: string[] };

export function Terminal() {
  const [history, setHistory] = useState<Entry[]>([{ command: "whoami", output: commands.whoami() }]);
  const [input, setInput] = useState("");
  const screen = useRef<HTMLDivElement>(null);
  // Characters of the latest entry typed so far.
  const [typed, setTyped] = useState(0);
  const [visible, setVisible] = useState(false);

  const last = history.at(-1);
  const total = last ? last.command.length + last.output.join("").length : 0;

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => e.isIntersecting && setVisible(true), { threshold: 0.5 });
    if (screen.current) observer.observe(screen.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || !last || typed >= total) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // The command is typed key by key; the output prints faster.
    const isCommand = typed < last.command.length;
    const timer = setTimeout(
      () => setTyped(reduced ? total : typed + (isCommand ? 1 : 3)),
      reduced ? 0 : isCommand ? 75 : 16,
    );
    return () => clearTimeout(timer);
  }, [visible, last, typed, total]);

  useEffect(() => {
    screen.current?.scrollTo({ top: screen.current.scrollHeight });
  }, [history, typed]);

  function run(raw: string) {
    const command = raw.trim().toLowerCase();
    if (!command) return;
    setInput("");
    setTyped(0);
    if (command === "clear") return setHistory([]);
    const output = Object.hasOwn(commands, command)
      ? commands[command]()
      : [`command not found: ${command}. Try "help".`];
    setHistory((h) => [...h, { command, output }]);
  }

  return (
    <div className="window flex h-full flex-col font-mono text-sm">
      <div className="window-bar">
        <span className="dots" aria-hidden="true" />
        <span>angel@portfolio: ~</span>
      </div>
      <div ref={screen} role="log" aria-label="Terminal output" tabIndex={0} className="h-64 grow basis-64 overflow-y-auto p-4">
        {history.map((entry, i) => {
          // Only the latest entry is animated; `left` is what remains to be typed.
          let left = i === history.length - 1 ? typed : Infinity;
          const typing = i === history.length - 1 && typed < total;
          const take = (text: string) => {
            const part = text.slice(0, Math.max(left, 0));
            left -= text.length;
            return part;
          };
          return (
            <div key={i} className="mb-3 break-words">
              <p>
                <span className="text-string">$</span> {take(entry.command)}
                {typing && <span className="cursor text-accent">_</span>}
              </p>
              {entry.output.map((line) => (
                <p key={line} className="text-muted">
                  {take(line)}
                </p>
              ))}
            </div>
          );
        })}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          run(input);
        }}
        className="flex items-center gap-2 border-t border-border px-4"
      >
        <span className="text-string" aria-hidden="true">$</span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          aria-label="Type a command"
          placeholder="type help and press Enter"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          className="min-h-11 w-full bg-transparent text-base sm:text-sm"
        />
      </form>
      <div className="flex flex-wrap gap-2 p-3">
        {shortcuts.map((c) => (
          <button key={c} type="button" onClick={() => run(c)} className="btn btn-small">
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
