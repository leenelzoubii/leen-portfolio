import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Clearly-marked stand-in for content that the CV does not provide.
 * Never replace these with invented details.
 */
export function Placeholder({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("placeholder px-3.5 py-3 text-sm", className)}>
      <p className="font-pixel text-[9px] tracking-[0.16em] uppercase text-ink-soft">
        To be added
      </p>
      <p className="mt-1.5 leading-relaxed text-ink-soft">{children}</p>
    </div>
  );
}
