import { cn } from "@/lib/utils";

/**
 * Continuous horizontal strip, like the reference site's marquees.
 * Duplicated content makes the -50% scroll seamless.
 */
export function Marquee({
  items,
  reverse = false,
  className,
}: {
  items: string[];
  reverse?: boolean;
  className?: string;
}) {
  const row = (key: string) => (
    <div key={key} className="flex shrink-0 items-center">
      {items.map((item, index) => (
        <span key={`${item}-${index}`} className="flex items-center">
          <span className="font-pixel px-5 text-[10px] tracking-[0.2em] uppercase sm:px-6 sm:text-xs">
            {item}
          </span>
          <span aria-hidden="true" className="text-[10px] opacity-50">
            ✦
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      aria-hidden="true"
      className={cn(
        "overflow-hidden border-y-2 border-ink bg-sage py-2.5",
        className,
      )}
    >
      <div className={cn("marquee", reverse && "marquee-reverse")}>
        {row("a")}
        {row("b")}
      </div>
    </div>
  );
}
