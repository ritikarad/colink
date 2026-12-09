import type { ButtonHTMLAttributes } from "react";
import { cn } from "../../lib/cn";

type Variant = "primary" | "secondary" | "danger" | "link";

const VARIANT: Record<Variant, string> = {
  primary:
    "bg-accent text-on-accent hover:bg-accent-strong disabled:opacity-60 rounded-md px-4 py-4 text-lg font-strong",
  secondary:
    "bg-ground text-ink border border-border-strong hover:bg-highlight rounded-md px-4 py-3 font-strong",
  danger:
    "bg-ground text-critical border border-critical hover:bg-surface-muted rounded-md px-4 py-3 font-strong",
  link: "text-accent underline font-strong p-0",
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  block?: boolean;
  /** Shows a busy label and blocks a second submit while a request runs. */
  busy?: boolean;
}

/** The one button (brand.md § Buttons): filled navy for the view's main action only. */
export function Button({
  variant = "primary",
  block = false,
  busy = false,
  className,
  children,
  disabled,
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || busy}
      aria-busy={busy || undefined}
      className={cn(
        "cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed",
        VARIANT[variant],
        block && "w-full",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
