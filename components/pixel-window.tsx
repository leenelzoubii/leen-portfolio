import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const tones = {
  pink: "bg-pink text-ink",
  sage: "bg-sage text-ink",
  cream: "bg-cream text-ink",
  lime: "bg-lime text-ink",
  ink: "bg-ink text-cream",
} as const;

export type PixelTone = keyof typeof tones;

/**
 * Retro "application window" card — the pixel-accent motif borrowed from the
 * arcade reference, rebuilt in the light editorial palette.
 */
export function PixelWindow({
  title,
  tone = "pink",
  children,
  className,
  contentClassName,
}: {
  title: string;
  tone?: PixelTone;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-[16px] border-2 border-ink bg-paper shadow-pixel",
        className,
      )}
    >
      <div
        className={cn(
          "flex items-center justify-between gap-3 border-b-2 border-ink px-3.5 py-2",
          tones[tone],
        )}
      >
        <span className="font-pixel text-[10px] leading-none tracking-[0.14em] uppercase">
          {title}
        </span>
        <span className="flex items-center gap-1" aria-hidden="true">
          <span className="h-2.5 w-2.5 border border-current bg-transparent" />
          <span className="h-2.5 w-2.5 border border-current bg-transparent" />
          <span className="h-2.5 w-2.5 border border-current bg-current" />
        </span>
      </div>
      <div className={cn("p-4 sm:p-5", contentClassName)}>{children}</div>
    </div>
  );
}
