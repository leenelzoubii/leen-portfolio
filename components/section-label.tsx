import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionLabel({
  children,
  tone = "pink",
  className,
}: {
  children: ReactNode;
  tone?: "pink" | "sage" | "cream";
  className?: string;
}) {
  const tones = {
    pink: "bg-pink",
    sage: "bg-sage",
    cream: "bg-cream",
  } as const;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-md border border-ink/30 px-2.5 py-1",
        "font-pixel text-[9px] tracking-[0.16em] uppercase",
        tones[tone],
        className,
      )}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 bg-ink" />
      {children}
    </span>
  );
}
