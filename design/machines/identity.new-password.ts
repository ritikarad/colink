// design/machines/identity.new-password.ts — statechart for screen identity.new-password
// XState v5 config shape; implementation imports it into createMachine(). Undefined
// transitions are unbuildable by design. Recorded by /waypoint.design-flow 2026-12-08.
export const new_passwordMachine = {
  id: "identity.new-password",
  initial: "editing",
  states: {
    editing: { on: { SUBMIT: "submitting", FIELD_CHANGED: "editing" } },
    submitting: {
      on: {
        SUCCEEDED: "saved",
        REJECTED: "invalid",
        LINK_INVALID: "linkInvalid",
        RATE_LIMITED: "rateLimited",
        FAILED: "failed",
      },
    },
    invalid: { on: { FIELD_CHANGED: "editing", SUBMIT: "submitting" } },
    rateLimited: { after: { 60000: "editing" } },
    failed: { on: { SUBMIT: "submitting", FIELD_CHANGED: "editing" } },
    linkInvalid: { type: "final" },
    saved: { type: "final" },
  },
} as const;
