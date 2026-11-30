"use client";

import { useState } from "react";
import { track } from "@/lib/track";

/** Copies the email address; falls back to opening the mail client. */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function onClick(event: React.MouseEvent<HTMLAnchorElement>) {
    if (!navigator.clipboard) return; // let the mailto: link work normally
    event.preventDefault();
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      track("cta_copy_email");
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <a
      href={`mailto:${email}`}
      onClick={onClick}
      data-cursor="Copy"
      className="group inline-flex h-14 items-center gap-3 rounded-full border-[1.5px] border-mist px-7 font-mono text-mono-label uppercase tracking-[0.08em] text-ink transition-colors duration-300 hover:border-ink md:h-16 md:px-9"
    >
      <span className="normal-case tracking-normal">{email}</span>
      <span aria-live="polite" className={copied ? "text-signal" : "text-ash"}>
        {copied ? "Copied ✓" : "Copy"}
      </span>
    </a>
  );
}
