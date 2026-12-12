import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/icons";
import { ProjectCard } from "@/components/project-card";
import { SectionLabel } from "@/components/section-label";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Project case studies: computer-vision autism screening, a RAG chatbot, an interactive ancient-civilization learning site and a socioeconomic data analysis.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="paper-grid border-b-2 border-ink px-4 py-12 sm:px-6 md:px-8 md:py-16">
        <div className="hero-in" style={{ animationDelay: "0ms" }}>
          <SectionLabel>Missions</SectionLabel>
        </div>
        <h1
          className="hero-in mt-4 max-w-3xl font-display text-4xl leading-[1.02] font-bold tracking-[-0.03em] sm:text-5xl lg:text-6xl"
          style={{ animationDelay: "70ms" }}
        >
          Every project,{" "}
          <span className="highlight highlight-pink">documented</span>.
        </h1>
        <p
          className="hero-in mt-5 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg"
          style={{ animationDelay: "140ms" }}
        >
          Each case study covers the description, the tools and methods, the
          live demo, the documentation and the repository. Where a detail is not
          in my CV yet, it is marked as “to be added” instead of being invented.
        </p>

        <h2 className="sr-only">Project case studies</h2>
        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>

        <p
          data-reveal
          className="mt-6 rounded-lg border border-ink/25 bg-paper px-4 py-3 text-xs leading-relaxed text-ink-soft"
        >
          <strong className="font-semibold text-ink">A note on links:</strong>{" "}
          demo and documentation URLs are still being published. The GitHub
          repositories for Manara and ACR are already linked; everything else is
          flagged as a placeholder until it is ready.
        </p>
      </section>

      <section className="bg-ink px-4 py-14 text-cream sm:px-6 md:px-8 md:py-16">
        <div
          className="flex flex-wrap items-center justify-between gap-6"
          data-reveal
        >
          <div>
            <p className="font-pixel text-[10px] tracking-[0.2em] uppercase text-pink">
              Mission select
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight">
              Want something like this for your team?
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/freelance"
              className="press group inline-flex items-center gap-2 rounded-full border-2 border-ink bg-pink px-5 py-3 text-sm font-bold text-ink shadow-[5px_5px_0_0_#faf8f2] focus-visible:outline-cream"
            >
              Request a project
              <ArrowUpRightIcon className="arrow-nudge h-4 w-4" />
            </Link>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 rounded-full border-2 border-cream/70 px-5 py-3 text-sm font-bold text-cream transition-colors hover:bg-cream/10 focus-visible:outline-cream"
            >
              Ask a question
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
