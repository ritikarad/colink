import Link from "next/link";
import type { ReactNode } from "react";

/** In-app navigation link in the brand link style. */
export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="font-strong text-accent underline focus-visible:outline-2 focus-visible:outline-accent"
    >
      {children}
    </Link>
  );
}
