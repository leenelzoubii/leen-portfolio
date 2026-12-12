import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";

export default function NotFound() {
  return (
    <section className="paper-grid flex min-h-[60vh] flex-col items-center justify-center px-4 py-20 text-center">
      <p className="font-pixel text-[10px] tracking-[0.2em] uppercase text-pink-deep">
        Error 404
      </p>
      <h1 className="mt-4 max-w-xl font-display text-4xl leading-tight font-bold tracking-tight sm:text-5xl">
        This level does not exist.
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-soft">
        The page you were looking for has moved or never existed. Head back to
        the start screen.
      </p>
      <Link
        href="/"
        className="press mt-6 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-pink px-5 py-3 text-sm font-bold shadow-pixel-sm"
      >
        Back to home
        <ArrowRightIcon className="h-4 w-4" />
      </Link>
    </section>
  );
}
