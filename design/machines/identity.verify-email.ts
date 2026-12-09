// design/machines/identity.verify-email.ts — statechart for screen identity.verify-email
// Recorded by /waypoint.design-flow 2026-12-08.
export const verify_emailMachine = {
  id: "identity.verify-email",
  initial: "waiting",
  states: {
    waiting: { on: { RESEND: "resending" } },
    resending: { on: { SUCCEEDED: "resent", RATE_LIMITED: "rateLimited", FAILED: "failed" } },
    resent: { on: { RESEND: "resending" } },
    rateLimited: { after: { 60000: "waiting" } },
    failed: { on: { RESEND: "resending" } },
  },
} as const;
