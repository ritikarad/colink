import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

/** Inline status or form-level error. Colour is never the only signal: the text carries it. */
export function Notice({
  tone = "info",
  children,
}: {
  tone?: "info" | "error";
  children: ReactNode;
}) {
  return (
    <p
      role={tone === "error" ? "alert" : "status"}
      className={cn(
        "rounded-md px-3 py-3 text-sm",
        tone === "error" ? "border border-critical text-critical" : "bg-highlight text-ink",
      )}
    >
      {children}
    </p>
  );
}
