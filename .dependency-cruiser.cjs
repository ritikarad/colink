/**
 * Architecture rules as a failing build (plan ADR-006; architecture/*.yaml rules).
 * profile and qa are the PUBLIC zone; notebook and growth are PRIVATE.
 */
const CTX = "src/contexts";

module.exports = {
  forbidden: [
    {
      name: "public-not-private",
      comment: "rule:colink.public-not-private — the public zone never depends on the private zone",
      severity: "error",
      from: { path: `^${CTX}/(profile|qa)/` },
      to: { path: `^${CTX}/(notebook|growth)/` },
    },
    {
      name: "domain-pure",
      comment: "rule:{ctx}.domain-pure — domain code has no framework, database or outer-layer imports",
      severity: "error",
      from: { path: `^(${CTX}/[^/]+/domain|src/shared/domain)/` },
      to: {
        path: [`^${CTX}/[^/]+/(application|infrastructure|ui)/`, "^src/shared/(application|infrastructure|http|ui)/", "^src/app/"],
        dependencyTypesNot: ["type-only"],
      },
    },
    {
      name: "domain-no-frameworks",
      severity: "error",
      from: { path: `^(${CTX}/[^/]+/domain|src/shared/domain)/` },
      to: { path: "node_modules/(react|next|drizzle-orm|better-auth|@neondatabase|@tanstack)/" },
    },
    {
      name: "application-no-infrastructure",
      comment: "rule:{ctx}.app-no-infra — use cases depend on ports, not adapters",
      severity: "error",
      from: { path: `^(${CTX}/[^/]+/application|src/shared/application)/` },
      to: { path: [`^${CTX}/[^/]+/(infrastructure|ui)/`, "^src/shared/(infrastructure|ui)/", "^src/app/"] },
    },
    {
      name: "no-foreign-internals",
      comment: "rule:colink.no-foreign-internals — another context is reached only through its published application ports",
      severity: "error",
      from: { path: `^${CTX}/([^/]+)/` },
      to: { path: `^${CTX}/([^/]+)/(domain|infrastructure|ui)/`, pathNot: `^${CTX}/$1/` },
    },
    {
      name: "presentation-thin",
      comment: "rule:colink.presentation-thin — routes call use cases via the composition root only",
      severity: "error",
      from: { path: "^src/app/" },
      to: { path: `^${CTX}/[^/]+/(domain|infrastructure)/`, pathNot: `^${CTX}/[^/]+/infrastructure/container\.ts$` },
    },
    {
      name: "ui-not-server",
      comment: "browser code never imports server infrastructure",
      severity: "error",
      from: { path: ["^src/shared/ui/", `^${CTX}/[^/]+/ui/`] },
      to: { path: ["^src/shared/infrastructure/", `^${CTX}/[^/]+/infrastructure/`] },
    },
    { name: "no-circular", severity: "error", from: {}, to: { circular: true } },
  ],
  options: {
    doNotFollow: { path: "node_modules" },
    exclude: { path: "\.test\.ts$" },
    tsConfig: { fileName: "tsconfig.json" },
    tsPreCompilationDeps: true,
  },
};
