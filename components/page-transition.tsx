"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Fades the page content in on every client-side navigation. */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <div key={pathname} className="page-enter">
      {children}
    </div>
  );
}
