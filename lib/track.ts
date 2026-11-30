/**
 * Fire-and-forget product analytics event. No-ops unless PostHog was
 * initialised (NEXT_PUBLIC_POSTHOG_KEY set) — see components/analytics/PostHogInit.tsx.
 */
export function track(event: string, properties?: Record<string, unknown>) {
  if (typeof window === "undefined" || !process.env.NEXT_PUBLIC_POSTHOG_KEY) return;
  import("posthog-js")
    .then(({ default: posthog }) => {
      if (posthog.__loaded) posthog.capture(event, properties);
    })
    .catch(() => {});
}
