import type { Metadata } from "next";
import type { ReactNode } from "react";
import { QueryProvider } from "@/shared/ui/components/query-provider";
import "@/shared/styles/globals.css";

export const metadata: Metadata = {
  title: "CoLink",
  description: "Everyone in your orbit, in one place.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
