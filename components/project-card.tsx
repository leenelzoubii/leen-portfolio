import Link from "next/link";
import type { CSSProperties } from "react";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/utils";
import { ArrowUpRightIcon } from "./icons";

const tones = {
  pink: "bg-pink",
  sage: "bg-sage",
  cream: "bg-cream",
  ink: "bg-ink text-cream",
} as const;

export function ProjectCard({
  project,
  index = 0,
}: {
  project: Project;
  index?: number;
}) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      data-reveal
      style={{ "--reveal-delay": `${index * 90}ms` } as CSSProperties}
      className="group block h-full rounded-card focus-visible:outline-offset-4"
      aria-label={`${project.title} — ${project.subtitle}`}
    >
      <article className="card-lift flex h-full flex-col rounded-card border-2 border-ink bg-paper p-5 shadow-pixel-sm sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <span
            className={cn(
              "rounded-md border border-ink/40 px-2 py-1 font-pixel text-[9px] tracking-[0.14em] uppercase",
              tones[project.tone],
            )}
          >
            Mission {project.index}
          </span>
          <span className="text-[11px] font-semibold tracking-wide text-ink-soft uppercase">
            {project.category}
          </span>
        </div>

        <h3 className="font-display mt-4 text-2xl leading-tight font-bold tracking-tight">
          {project.title}
        </h3>
        <p className="mt-1 text-sm font-semibold text-ink-soft">
          {project.subtitle}
        </p>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink-soft">
          {project.summary}
        </p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tools used">
          {project.tools.slice(0, 3).map((tool) => (
            <li key={tool} className="chip">
              {tool}
            </li>
          ))}
          {project.tools.length > 3 && (
            <li className="chip">+{project.tools.length - 3}</li>
          )}
        </ul>

        <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-sm font-bold">
          <span>Open case study</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/40 bg-cream transition-colors group-hover:bg-pink">
            <ArrowUpRightIcon className="h-4 w-4" />
          </span>
        </div>
      </article>
    </Link>
  );
}
