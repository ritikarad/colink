// design/machines/identity.reset-password.ts — statechart for screen identity.reset-password
// XState v5 config shape; implementation imports it into createMachine(). Undefined
// transitions are unbuildable by design. Recorded by /waypoint.design-flow 2026-12-08.
export const reset_passwordMachine = {
  id: "identity.reset-password",
  initial: "editing",
  states: {
    editing: { on: { SUBMIT: "submitting", FIELD_CHANGED: "editing" } },
    submitting: {
      on: {
        SUCCEEDED: "linkSent",
        REJECTED: "invalid",
        RATE_LIMITED: "rateLimited",
        FAILED: "failed",
      },
    },
    invalid: { on: { FIELD_CHANGED: "editing", SUBMIT: "submitting" } },
    rateLimited: { after: { 60000: "editing" } },
    failed: { on: { SUBMIT: "submitting", FIELD_CHANGED: "editing" } },
    linkSent: { type: "final" },
  },
} as const;
