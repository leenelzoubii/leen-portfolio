import Link from "next/link";
import type { CSSProperties } from "react";
import { AnimatedStat } from "@/components/animated-stat";
import { ArrowRightIcon, ArrowUpRightIcon, CheckIcon } from "@/components/icons";
import { Marquee } from "@/components/marquee";
import { PixelWindow } from "@/components/pixel-window";
import { ProfilePhoto } from "@/components/profile-photo";
import { ProjectCard } from "@/components/project-card";
import { SectionLabel } from "@/components/section-label";
import { projects } from "@/content/projects";
import { education, site } from "@/content/site";

function PlayerRow({
  term,
  value,
  accent = false,
}: {
  term: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="flex gap-3">
      <dt className="w-20 shrink-0 font-pixel text-[9px] leading-5 tracking-[0.1em] uppercase text-ink-soft">
        {term}
      </dt>
      <dd className={accent ? "font-semibold" : "text-ink"}>{value}</dd>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <section className="paper-grid border-b-2 border-ink">
        <div className="px-4 pt-10 pb-12 sm:px-6 md:px-8 md:pt-14 md:pb-16 lg:pb-20">
          <div className="grid items-start gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
            <div>
              <div
                className="hero-in flex flex-wrap items-center gap-2"
                style={{ animationDelay: "0ms" }}
              >
                <SectionLabel>Level 01 — Meet the player</SectionLabel>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/30 bg-paper px-2.5 py-1 text-[11px] font-semibold">
                  <span
                    aria-hidden="true"
                    className="availability-dot h-2 w-2 rounded-full bg-mint"
                  />
                  Available for freelance
                </span>
              </div>

              <h1
                className="hero-in mt-5 font-display text-[2.7rem] leading-[0.95] font-bold tracking-[-0.03em] sm:text-6xl lg:text-[4.3rem]"
                style={{ animationDelay: "70ms" }}
              >
                Data scientist,{" "}
                <span className="highlight highlight-pink">AI engineer</span>{" "}
                &amp;{" "}
                <span className="highlight highlight-sage">designer</span>.
              </h1>

              <p
                className="hero-in mt-5 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg"
                style={{ animationDelay: "140ms" }}
              >
                {site.shortBio}
              </p>

              <div
                className="hero-in mt-7 flex flex-wrap gap-3"
                style={{ animationDelay: "210ms" }}
              >
                <Link
                  href="/freelance"
                  className="press group inline-flex items-center gap-2 rounded-full border-2 border-ink bg-pink px-5 py-3 text-sm font-bold shadow-pixel-sm"
                >
                  Start a freelance project
                  <ArrowUpRightIcon className="arrow-nudge h-4 w-4" />
                </Link>
                <Link
                  href="/projects"
                  className="group inline-flex items-center gap-2 rounded-full border-2 border-ink bg-paper px-5 py-3 text-sm font-bold transition-colors hover:bg-sage-soft"
                >
                  Explore projects
                  <ArrowRightIcon className="arrow-nudge h-4 w-4" />
                </Link>
              </div>

              <p
                className="hero-in mt-6 font-pixel text-[9px] tracking-[0.16em] uppercase text-ink-soft"
                style={{ animationDelay: "280ms" }}
              >
                {site.currentRole} · {site.location}
              </p>
            </div>

            <div
              className="hero-in relative mx-auto w-full max-w-md lg:mx-0"
              style={{ animationDelay: "120ms" }}
            >
              <span
                aria-hidden="true"
                className="floaty absolute -top-3 -right-2 z-10 rounded-md border-2 border-ink bg-lime px-2 py-1 font-pixel text-[9px] tracking-[0.08em] uppercase shadow-pixel-sm sm:-right-4"
                style={
                  {
                    "--float-tilt": "3deg",
                    "--float-delay": "0ms",
                  } as CSSProperties
                }
              >
                1st of 50+ teams
              </span>

              <PixelWindow title="Player card" tone="pink">
                <div className="flex items-center gap-4">
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg border-2 border-ink shadow-pixel-sm">
                    <ProfilePhoto sizes="80px" priority position="50% 24%" />
                  </div>
                  <div>
                    <p className="font-pixel text-[9px] tracking-[0.14em] uppercase text-ink-soft">
                      Player 01
                    </p>
                    <p className="font-display text-2xl leading-tight font-bold">
                      {site.name}
                    </p>
                    <p className="text-sm text-ink-soft">{site.role}</p>
                  </div>
                </div>

                <dl className="mt-5 space-y-2.5 border-t border-line pt-4 text-sm">
                  <PlayerRow term="Class" value="Data Science · GPA 3.82/4.0" />
                  <PlayerRow
                    term="Specialty"
                    value="NLP · Computer Vision · Data"
                  />
                  <PlayerRow
                    term="Mission"
                    value="Ship AI that people can actually use"
                  />
                  <PlayerRow
                    term="Status"
                    value={site.availability}
                    accent
                  />
                </dl>
              </PixelWindow>

              <span
                aria-hidden="true"
                className="floaty absolute -bottom-4 -left-3 rounded-md border-2 border-ink bg-cream px-2 py-1 font-pixel text-[9px] tracking-[0.08em] uppercase shadow-pixel-sm"
                style={
                  {
                    "--float-tilt": "-6deg",
                    "--float-delay": "700ms",
                  } as CSSProperties
                }
              >
                IELTS 8.0 · English
              </span>
            </div>
          </div>
        </div>
      </section>

      <Marquee
        items={[
          "Natural Language Processing",
          "Computer Vision",
          "RAG & LLMs",
          "Data Analysis",
          "Visual Design",
          "MedTech",
          "English",
        ]}
      />

      <section className="border-b-2 border-ink px-4 py-12 sm:px-6 md:px-8 md:py-16">
        <div
          className="flex flex-wrap items-end justify-between gap-4"
          data-reveal
        >
          <div>
            <SectionLabel tone="sage">Missions</SectionLabel>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Selected work
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">
              Four projects from my CV — a graduation project, two freelance
              builds and a data study. Each case study lists the tools, the
              methods and what is still being published.
            </p>
          </div>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-1.5 text-sm font-bold underline-offset-4 hover:underline"
          >
            View all projects
            <ArrowRightIcon className="arrow-nudge h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </section>

      <section className="border-b-2 border-ink bg-sage-soft px-4 py-12 sm:px-6 md:px-8 md:py-16">
        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div data-reveal>
            <SectionLabel>Level 02 — About</SectionLabel>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              A scientist who designs, and a designer who ships.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-soft sm:text-base">
              {site.summary}
            </p>

            <dl className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {site.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg border-2 border-ink bg-paper px-3 py-3"
                >
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <AnimatedStat
                      value={stat.value}
                      className="font-display block text-2xl leading-none font-bold"
                    />
                    <span className="mt-1 block text-[11px] font-semibold uppercase tracking-wide text-ink-soft">
                      {stat.label}
                    </span>
                    <span className="mt-0.5 block text-[10px] text-ink-soft">
                      {stat.note}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>

            <Link
              href="/about"
              className="group mt-7 inline-flex items-center gap-1.5 text-sm font-bold underline-offset-4 hover:underline"
            >
              Read the full story
              <ArrowRightIcon className="arrow-nudge h-4 w-4" />
            </Link>
          </div>

          <div
            data-reveal
            style={{ "--reveal-delay": "120ms" } as CSSProperties}
          >
            <PixelWindow title="Training log" tone="sage">
            <p className="font-pixel text-[9px] tracking-[0.14em] uppercase text-ink-soft">
              Education
            </p>
            <p className="mt-2 font-display text-xl leading-tight font-bold">
              {education.degree}
            </p>
            <p className="mt-1 text-sm text-ink-soft">
              {education.school} · {education.location}
            </p>

            <dl className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-ink-soft">Graduation</dt>
                <dd className="font-semibold">{education.graduation}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-soft">GPA</dt>
                <dd className="font-semibold">{education.gpa}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-soft">Honours</dt>
                <dd className="font-semibold">{education.honours}</dd>
              </div>
            </dl>

            <p className="mt-4 font-pixel text-[9px] tracking-[0.14em] uppercase text-ink-soft">
              Focus areas
            </p>
            <ul className="mt-2 space-y-1.5 text-sm">
              {site.focusAreas.map((area) => (
                <li key={area} className="flex items-start gap-2">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-sage-deep" />
                  {area}
                </li>
              ))}
            </ul>
            </PixelWindow>
          </div>
        </div>
      </section>

      <section className="bg-ink px-4 py-14 text-cream sm:px-6 md:px-8 md:py-16">
        <div
          className="grid items-center gap-8 md:grid-cols-[1.4fr_auto]"
          data-reveal
        >
          <div>
            <p className="font-pixel text-[10px] tracking-[0.2em] uppercase text-pink">
              Level 03 — New quest
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Have a project in mind?
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-cream/75 sm:text-base">
              Tell me what you are building and your budget range. You will get
              an automatic confirmation email, and I will reply personally if
              we are a good fit.
            </p>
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
              Email me directly
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
