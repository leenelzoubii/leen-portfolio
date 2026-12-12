"use client";

import { useEffect, useRef, useState } from "react";

function parseValue(value: string) {
  const match = value.match(/^([\d.,]+)(.*)$/);
  if (!match) return null;
  const numeric = Number(match[1].replace(/,/g, ""));
  if (!Number.isFinite(numeric)) return null;
  return {
    numeric,
    suffix: match[2],
    decimals: (match[1].split(".")[1] ?? "").length,
    grouped: match[1].includes(","),
  };
}

/**
 * Counts up when scrolled into view. Renders the final value on the server so
 * there is no layout shift, and exposes the final value to screen readers.
 */
export function AnimatedStat({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const element = ref.current;
    const parsed = parseValue(value);
    if (!element || !parsed) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value);
      return;
    }

    // Values like "1st" would briefly read "0st"; not worth animating.
    if (parsed.numeric < 2 && parsed.decimals === 0) {
      setDisplay(value);
      return;
    }

    let frame = 0;
    let started = false;
    const duration = 1100;

    const format = (number: number) =>
      parsed.grouped
        ? `${number.toLocaleString("en-US", {
            minimumFractionDigits: parsed.decimals,
            maximumFractionDigits: parsed.decimals,
          })}${parsed.suffix}`
        : `${number.toFixed(parsed.decimals)}${parsed.suffix}`;

    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        setDisplay(
          t === 1 ? value : format(parsed.numeric * eased),
        );
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (started || !entries.some((entry) => entry.isIntersecting)) return;
        started = true;
        observer.disconnect();
        setDisplay(format(0));
        run();
      },
      { threshold: 0.4 },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span className={className}>
      <span aria-hidden="true" ref={ref}>
        {display}
      </span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
