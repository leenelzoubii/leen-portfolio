import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { AnimatedStat } from "@/components/animated-stat";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  GitHubIcon,
} from "@/components/icons";
import { Placeholder } from "@/components/placeholder";
import { PixelWindow } from "@/components/pixel-window";
import { SectionLabel } from "@/components/section-label";
import { getNextProject, getProject, projects } from "@/content/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.summary,
  };
}

function PillLink({
  href,
  children,
  variant = "cream",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "pink" | "cream";
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className={
        variant === "pink"
          ? "press inline-flex items-center gap-2 rounded-full border-2 border-ink bg-pink px-4 py-2.5 text-sm font-bold shadow-pixel-sm"
          : "inline-flex items-center gap-2 rounded-full border-2 border-ink bg-paper px-4 py-2.5 text-sm font-bold transition-colors hover:bg-sage-soft"
      }
    >
      {children}
      <ArrowUpRightIcon className="h-4 w-4" />
    </a>
  );
}

function UnavailableLink({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border-2 border-dashed border-ink/40 px-4 py-2.5 text-sm font-semibold text-ink-soft">
      {label}
      <span className="font-pixel text-[8px] tracking-[0.1em] uppercase">
        to be added
      </span>
    </span>
  );
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const next = getNextProject(project.slug);

  return (
    <article>
      <div className="border-b border-line px-4 py-3 sm:px-6 md:px-8">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-xs font-semibold text-ink-soft hover:text-ink"
        >
          <ArrowRightIcon className="h-3.5 w-3.5 rotate-180" />
          All projects
        </Link>
      </div>

      <header className="paper-grid border-b-2 border-ink px-4 py-10 sm:px-6 md:px-8 md:py-14">
        <div
          className="hero-in flex flex-wrap items-center gap-2"
          style={{ animationDelay: "0ms" }}
        >
          <SectionLabel>Mission {project.index}</SectionLabel>
          <span className="text-[11px] font-semibold tracking-wide text-ink-soft uppercase">
            {project.category}
          </span>
        </div>

        <h1
          className="hero-in mt-4 max-w-3xl font-display text-4xl leading-[1.02] font-bold tracking-[-0.03em] sm:text-5xl lg:text-[3.6rem]"
          style={{ animationDelay: "70ms" }}
        >
          {project.title}
        </h1>
        <p
          className="hero-in mt-2 max-w-2xl text-lg font-semibold text-ink-soft"
          style={{ animationDelay: "120ms" }}
        >
          {project.subtitle}
        </p>
        <p
          className="hero-in mt-4 max-w-2xl text-base leading-relaxed text-ink-soft"
          style={{ animationDelay: "170ms" }}
        >
          {project.summary}
        </p>

        <p
          className="hero-in mt-4 font-pixel text-[9px] tracking-[0.14em] uppercase text-ink-soft"
          style={{ animationDelay: "220ms" }}
        >
          {project.period ?? "Date not listed in CV"}
        </p>

        {project.metrics.length > 0 && (
          <dl
            className="hero-in mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4"
            style={{ animationDelay: "260ms" }}
          >
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-lg border-2 border-ink bg-paper px-3 py-3"
              >
                <dd className="font-display text-2xl leading-none font-bold">
                  <AnimatedStat value={metric.value} />
                </dd>
                <dt className="mt-1 text-[10px] font-semibold uppercase tracking-wide text-ink-soft">
                  {metric.label}
                </dt>
              </div>
            ))}
          </dl>
        )}

        <div
          className="hero-in mt-7 flex flex-wrap items-center gap-3"
          style={{ animationDelay: "300ms" }}
        >
          {project.links.demo ? (
            <PillLink href={project.links.demo} variant="pink">
              Live demo
            </PillLink>
          ) : (
            <UnavailableLink label="Live demo" />
          )}

          {project.links.repo ? (
            <PillLink href={project.links.repo}>
              <GitHubIcon className="h-4 w-4" />
              Repository
            </PillLink>
          ) : (
            <UnavailableLink label="Repository" />
          )}

          <a
            href="#documentation"
            className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-paper px-4 py-2.5 text-sm font-bold transition-colors hover:bg-sage-soft"
          >
            Documentation
            <ArrowRightIcon className="h-4 w-4 rotate-90" />
          </a>
        </div>
      </header>

      <div className="grid gap-10 px-4 py-10 sm:px-6 md:px-8 md:py-14 lg:grid-cols-[1fr_320px] lg:gap-14">
        <div className="space-y-10">
          <section aria-labelledby="overview-heading" data-reveal>
            <SectionLabel tone="sage">Overview</SectionLabel>
            <h2
              id="overview-heading"
              className="mt-3 font-display text-2xl font-bold tracking-tight"
            >
              What it is
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink-soft sm:text-base">
              {project.overview.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section aria-labelledby="highlights-heading" data-reveal>
            <SectionLabel>Highlights</SectionLabel>
            <h2
              id="highlights-heading"
              className="mt-3 font-display text-2xl font-bold tracking-tight"
            >
              What I built
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-soft sm:text-base">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-2.5">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-sage-deep" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="stack-heading" data-reveal>
            <SectionLabel tone="sage">Stack</SectionLabel>
            <h2
              id="stack-heading"
              className="mt-3 font-display text-2xl font-bold tracking-tight"
            >
              Tools &amp; methods
            </h2>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              <div>
                <h3 className="font-pixel text-[9px] tracking-[0.14em] uppercase text-ink-soft">
                  Tools
                </h3>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {project.tools.map((tool) => (
                    <li key={tool} className="chip">
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-pixel text-[9px] tracking-[0.14em] uppercase text-ink-soft">
                  Methods
                </h3>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {project.methods.map((method) => (
                    <li key={method} className="chip bg-sage-soft">
                      {method}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section
            id="documentation"
            aria-labelledby="documentation-heading"
            className="scroll-mt-24"
            data-reveal
          >
            <SectionLabel tone="pink">Documentation</SectionLabel>
            <h2
              id="documentation-heading"
              className="mt-3 font-display text-2xl font-bold tracking-tight"
            >
              How it is documented
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft sm:text-base">
              {project.documentation.summary}
            </p>

            {project.documentation.link ? (
              <PillLink href={project.documentation.link}>
                Open documentation
              </PillLink>
            ) : (
              <Placeholder className="mt-4">
                A documentation link has not been added for this project yet.
                The description, tools and methods above are taken from my CV.
              </Placeholder>
            )}
          </section>
        </div>

        <aside
          className="space-y-5 lg:sticky lg:top-24 lg:self-start"
          data-reveal
          style={{ "--reveal-delay": "120ms" } as CSSProperties}
        >
          <PixelWindow title="Mission file" tone="cream" contentClassName="p-4">
            <dl className="space-y-2.5 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-ink-soft">Category</dt>
                <dd className="text-right font-semibold">{project.category}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-ink-soft">Period</dt>
                <dd className="text-right font-semibold">
                  {project.period ?? (
                    <span className="text-xs font-normal text-ink-soft">
                      Not listed in CV
                    </span>
                  )}
                </dd>
              </div>
              <div className="flex justify-between gap-3 border-t border-line pt-2.5">
                <dt className="text-ink-soft">Source</dt>
                <dd className="text-right font-semibold">CV</dd>
              </div>
            </dl>
          </PixelWindow>

          <div className="rounded-card border-2 border-ink bg-paper p-4 shadow-pixel-sm">
            <h2 className="font-pixel text-[9px] tracking-[0.14em] uppercase text-ink-soft">
              Project links
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                {project.links.demo ? (
                  <a
                    href={project.links.demo}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex items-center justify-between gap-2 font-semibold underline-offset-4 hover:underline"
                  >
                    Live demo
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </a>
                ) : (
                  <div>
                    <p className="flex items-center justify-between gap-2 text-ink-soft">
                      Live demo
                      <span className="font-pixel text-[8px] uppercase">
                        to be added
                      </span>
                    </p>
                  </div>
                )}
              </li>
              <li>
                {project.links.repo ? (
                  <a
                    href={project.links.repo}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex items-center justify-between gap-2 font-semibold underline-offset-4 hover:underline"
                  >
                    GitHub repository
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </a>
                ) : (
                  <div>
                    <p className="flex items-center justify-between gap-2 text-ink-soft">
                      GitHub repository
                      <span className="font-pixel text-[8px] uppercase">
                        to be added
                      </span>
                    </p>
                  </div>
                )}
              </li>
              <li>
                {project.links.docs ? (
                  <a
                    href={project.links.docs}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex items-center justify-between gap-2 font-semibold underline-offset-4 hover:underline"
                  >
                    Documentation
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </a>
                ) : (
                  <a
                    href="#documentation"
                    className="flex items-center justify-between gap-2 text-ink-soft underline-offset-4 hover:underline"
                  >
                    Documentation
                    <ArrowRightIcon className="h-4 w-4 rotate-90" />
                  </a>
                )}
              </li>
            </ul>
          </div>

          <Link
            href={`/projects/${next.slug}`}
            className="group block rounded-card border-2 border-ink bg-sage-soft p-4 shadow-pixel-sm transition-transform hover:-translate-y-0.5"
          >
            <p className="font-pixel text-[9px] tracking-[0.14em] uppercase text-ink-soft">
              Next mission
            </p>
            <p className="mt-1 font-display text-lg leading-tight font-bold">
              {next.title}
            </p>
            <p className="mt-1 line-clamp-2 text-xs text-ink-soft">
              {next.subtitle}
            </p>
            <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold">
              Open case study
              <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </aside>
      </div>
    </article>
  );
}
