"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { SECTIONS } from "@/lib/nav";
import { SITE_CONFIG, SOCIAL_LINKS, bookingHref } from "@/lib/site-config";
import { track } from "@/lib/track";
import { cn } from "@/lib/cn";

type Command = { id: string; label: string; group: string; hint?: string; run: () => void };

/** ⌘K / Ctrl+K quick-jump: sections, actions and links, keyboard-first. */
export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const reduceMotion = useReducedMotion();

  const commands = useMemo<Command[]>(() => {
    const go = (href: string) => () => {
      window.location.href = href;
    };
    const open = (href: string) => () => window.open(href, "_blank", "noopener");
    return [
      ...SECTIONS.map((s) => ({ id: `s-${s.id}`, label: s.label, group: "Jump to", run: go(`#${s.id}`) })),
      { id: "book", label: "Book a call", group: "Actions", hint: "Primary", run: () => (track("cta_book_call", { from: "cmdk" }), go(bookingHref())()) },
      {
        id: "copy",
        label: "Copy email address",
        group: "Actions",
        hint: SITE_CONFIG.email,
        run: () => {
          navigator.clipboard?.writeText(SITE_CONFIG.email);
          track("cta_copy_email", { from: "cmdk" });
        },
      },
      { id: "resume", label: "Download résumé", group: "Actions", run: go(SITE_CONFIG.resume) },
      { id: "work", label: "All projects", group: "Actions", run: go("/work") },
      ...SOCIAL_LINKS.map((l) => ({ id: `l-${l.label}`, label: l.label, group: "Elsewhere", run: open(l.href) })),
    ];
  }, []);

  const filtered = commands.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setQuery("");
        setCursor(0);
        setOpen((o) => !o);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    const id = requestAnimationFrame(() => input.current?.focus());
    return () => cancelAnimationFrame(id);
  }, [open]);

  function runAt(index: number) {
    const command = filtered[index];
    if (!command) return;
    setOpen(false);
    command.run();
  }

  let lastGroup = "";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[250] flex items-start justify-center bg-paper/70 px-4 pt-[15vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.2 }}
          onClick={() => setOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Quick navigation"
            initial={{ y: reduceMotion ? 0 : 12, scale: reduceMotion ? 1 : 0.98 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: reduceMotion ? 0 : 8, scale: reduceMotion ? 1 : 0.98 }}
            transition={{ duration: reduceMotion ? 0 : 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-[var(--radius-xl)] border-[1px] border-mist bg-fog shadow-[0_40px_80px_-20px_rgb(17_17_17/0.35)]"
          >
            <input
              ref={input}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setCursor(0);
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") {
                  e.preventDefault();
                  setCursor((c) => Math.min(c + 1, filtered.length - 1));
                } else if (e.key === "ArrowUp") {
                  e.preventDefault();
                  setCursor((c) => Math.max(c - 1, 0));
                } else if (e.key === "Enter") {
                  e.preventDefault();
                  runAt(cursor);
                }
              }}
              placeholder="Jump to a section or action…"
              aria-label="Search sections and actions"
              aria-controls="cmdk-list"
              className="w-full border-b-[1px] border-mist h-14 bg-transparent px-4 text-body text-ink outline-none placeholder:text-ash"
            />
            <ul id="cmdk-list" role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
              {filtered.length === 0 && <li className="px-2 py-6 text-center text-body-s text-ash">No matches</li>}
              {filtered.map((command, i) => {
                const header = command.group !== lastGroup ? command.group : null;
                lastGroup = command.group;
                return (
                  <li key={command.id} role="option" aria-selected={i === cursor}>
                    {header && <p className="px-2 pb-1 pt-4 font-mono text-[10px] uppercase tracking-[0.1em] text-ash">{header}</p>}
                    <button
                      type="button"
                      onMouseEnter={() => setCursor(i)}
                      onClick={() => runAt(i)}
                      className={cn(
                        "flex w-full items-center justify-between rounded-[calc(var(--radius-xl)_-_0.5rem_-_1px)] px-2 py-2 text-left text-body-s transition-colors active:!scale-100",
                        i === cursor ? "bg-signal text-paper" : "text-graphite",
                      )}
                    >
                      {command.label}
                      {command.hint && <span className={cn("font-mono text-[11px]", i === cursor ? "text-paper/70" : "text-ash")}>{command.hint}</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
            <p className="flex justify-between border-t-[1px] h-10 items-center border-mist px-4 font-mono text-[10px] uppercase tracking-[0.1em] text-ash">
              <span>↑↓ navigate · ↵ select</span>
              <span>esc to close</span>
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
