// design/machines/identity.log-in.ts — statechart for screen identity.log-in
// XState v5 config shape; implementation imports it into createMachine(). Undefined
// transitions are unbuildable by design. Recorded by /waypoint.design-flow 2026-12-08.
export const log_inMachine = {
  id: "identity.log-in",
  initial: "editing",
  states: {
    editing: { on: { SUBMIT: "submitting", FIELD_CHANGED: "editing" } },
    submitting: {
      on: {
        SUCCEEDED: "loggedIn",
        REJECTED: "invalid",
        NOT_VERIFIED: "notVerified",
        RATE_LIMITED: "rateLimited",
        FAILED: "failed",
      },
    },
    invalid: { on: { FIELD_CHANGED: "editing", SUBMIT: "submitting" } },
    rateLimited: { after: { 60000: "editing" } },
    failed: { on: { SUBMIT: "submitting", FIELD_CHANGED: "editing" } },
    notVerified: { on: { RESEND: "editing", FIELD_CHANGED: "editing" } },
    loggedIn: { type: "final" },
  },
} as const;
