"use client";

import { useEffect, useState } from "react";

// Arqum's local time plus a light "what I'm probably doing" status.
// Client-only: renders nothing until mounted so the server-rendered markup
// never has to guess the time, avoiding a hydration mismatch.
// No city, deliberately: the site doesn't surface where Arqum is based
// (see SITE_CONFIG / lib/json-ld.ts). The time zone only drives the clock.
const TIME_ZONE = "Asia/Karachi";

function statusFor(hour: number) {
  if (hour < 7) return "Probably asleep";
  if (hour < 10) return "Probably on coffee #1";
  if (hour < 19) return "Probably designing";
  if (hour < 22) return "Probably shipping something";
  return "Probably gaming";
}

export function Clock() {
  const [now, setNow] = useState<{ time: string; status: string } | null>(null);

  useEffect(() => {
    const update = () => {
      const date = new Date();
      const time = date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: TIME_ZONE });
      const hour = Number(new Intl.DateTimeFormat("en-US", { hour: "numeric", hourCycle: "h23", timeZone: TIME_ZONE }).format(date));
      setNow({ time, status: statusFor(hour) });
    };
    update();
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, []);

  if (!now) return null;

  return (
    <p className="font-mono text-mono-label uppercase text-ash" suppressHydrationWarning>
      <span className="tabular-nums text-graphite">{now.time}</span> my time
      <span aria-hidden="true" className="mx-2 text-mist">/</span>
      {now.status}
      <span aria-hidden="true" className="ml-1.5 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-signal align-middle" />
    </p>
  );
}
