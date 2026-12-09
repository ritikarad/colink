// design/machines/identity.account.ts — statechart for screen identity.account
// Delete is irreversible-high-value: type-to-confirm in a dialog (QOC-identity-002).
// Recorded by /waypoint.design-flow 2026-12-08.
export const accountMachine = {
  id: "identity.account",
  initial: "loading",
  states: {
    loading: { on: { LOADED: "viewing", FAILED: "loadError" } },
    loadError: { on: { RETRY: "loading" } },
    viewing: { on: { DELETE_REQUESTED: "confirmingDelete" } },
    confirmingDelete: {
      initial: "mismatch",
      on: { CANCEL: "viewing" },
      states: {
        mismatch: { on: { TYPED_MATCH: "match" } },
        match: { on: { TYPED_MISMATCH: "mismatch", CONFIRM: "#identity.account.deleting" } },
      },
    },
    deleting: { on: { SUCCEEDED: "deleted", FAILED: "deleteFailed" } },
    deleteFailed: { on: { CANCEL: "viewing", CONFIRM: "deleting" } },
    deleted: { type: "final" },
  },
} as const;
