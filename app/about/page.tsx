import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { AnimatedStat } from "@/components/animated-stat";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/icons";
import { PixelWindow } from "@/components/pixel-window";
import { ProfilePhoto } from "@/components/profile-photo";
import { SectionLabel } from "@/components/section-label";
import { SocialIcons } from "@/components/social-icons";
import {
  awards,
  education,
  experience,
  languages,
  leadership,
  site,
  skillGroups,
} from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Data scientist and AI engineer Leen El Zoubi — education, skills, experience, awards and volunteering.",
};

export default function AboutPage() {
  return (
    <>
      <section className="paper-grid border-b-2 border-ink px-4 py-12 sm:px-6 md:px-8 md:py-16">
        <div className="hero-in" style={{ animationDelay: "0ms" }}>
          <SectionLabel>Level 02 — About</SectionLabel>
        </div>
        <h1
          className="hero-in mt-4 max-w-3xl font-display text-4xl leading-[1.02] font-bold tracking-[-0.03em] sm:text-5xl lg:text-6xl"
          style={{ animationDelay: "70ms" }}
        >
          Data, AI and a{" "}
          <span className="highlight highlight-pink">designer&rsquo;s eye</span>{" "}
          for detail.
        </h1>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div className="hero-in" style={{ animationDelay: "140ms" }}>
            <p className="text-base leading-relaxed text-ink-soft sm:text-lg">
              {site.summary}
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">
              {site.tagline}
            </p>

            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Focus areas">
              {site.focusAreas.map((area) => (
                <li key={area} className="chip">
                  {area}
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <SocialIcons />
              <Link
                href="/freelance"
                className="press group inline-flex items-center gap-2 rounded-full border-2 border-ink bg-pink px-4 py-2.5 text-sm font-bold shadow-pixel-sm"
              >
                Work with me
                <ArrowUpRightIcon className="arrow-nudge h-4 w-4" />
              </Link>
            </div>
          </div>

          <div
            className="hero-in relative mx-auto w-full max-w-sm lg:mx-0"
            style={{ animationDelay: "200ms" }}
          >
            <span
              aria-hidden="true"
              className="floaty absolute -top-3 -right-2 z-10 rounded-md border-2 border-ink bg-lime px-2 py-1 font-pixel text-[9px] tracking-[0.08em] uppercase shadow-pixel-sm sm:-right-4"
              style={
                {
                  "--float-tilt": "3deg",
                  "--float-delay": "200ms",
                } as CSSProperties
              }
            >
              Class of 2026
            </span>

            <div className="overflow-hidden rounded-[16px] border-2 border-ink bg-paper shadow-pixel">
              <div className="flex items-center justify-between gap-3 border-b-2 border-ink bg-pink px-3.5 py-2">
                <span className="font-pixel text-[10px] leading-none tracking-[0.14em] uppercase">
                  Graduate file
                </span>
                <span className="flex items-center gap-1" aria-hidden="true">
                  <span className="h-2.5 w-2.5 border border-current" />
                  <span className="h-2.5 w-2.5 border border-current" />
                  <span className="h-2.5 w-2.5 border border-current bg-current" />
                </span>
              </div>

              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <ProfilePhoto
                  sizes="(min-width: 1024px) 380px, 90vw"
                  priority
                  position="50% 20%"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 via-ink/40 to-transparent p-4 pt-12">
                  <p className="font-display text-xl leading-tight font-bold text-cream">
                    {site.name}
                  </p>
                  <p className="text-xs font-semibold tracking-wide text-cream/85 uppercase">
                    {site.role}
                  </p>
                </div>
              </div>

              <div className="p-4">
                <dl className="grid grid-cols-2 gap-3">
                  {site.stats.map((stat) => (
                    <div key={stat.label}>
                      <dt className="text-[10px] font-semibold tracking-wide text-ink-soft uppercase">
                        {stat.label}
                      </dt>
                      <dd className="font-display text-xl font-bold">
                        <AnimatedStat value={stat.value} />
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-4 flex items-center gap-2 rounded-md border border-ink/25 bg-sage-soft px-2.5 py-2 text-xs font-semibold">
                  <span
                    aria-hidden="true"
                    className="availability-dot h-2 w-2 rounded-full bg-mint"
                  />
                  {site.availability}
                </p>
              </div>
            </div>

            <span
              aria-hidden="true"
              className="floaty absolute -bottom-4 -left-3 rounded-md border-2 border-ink bg-cream px-2 py-1 font-pixel text-[9px] tracking-[0.08em] uppercase shadow-pixel-sm"
              style={
                {
                  "--float-tilt": "-5deg",
                  "--float-delay": "900ms",
                } as CSSProperties
              }
            >
              GPA 3.82 / 4.0
            </span>
          </div>
        </div>
      </section>

      <section className="border-b-2 border-ink px-4 py-12 sm:px-6 md:px-8 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div data-reveal>
            <SectionLabel tone="sage">Training log</SectionLabel>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight">
              Education
            </h2>
            <div className="mt-5 rounded-card border-2 border-ink bg-paper p-5 shadow-pixel-sm">
              <p className="font-display text-xl leading-tight font-bold">
                {education.degree}
              </p>
              <p className="mt-1 text-sm text-ink-soft">
                {education.school} · {education.location}
              </p>
              <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-line pt-4 text-sm">
                <div>
                  <dt className="text-[10px] uppercase tracking-wide text-ink-soft">
                    Graduated
                  </dt>
                  <dd className="font-semibold">{education.graduation}</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-wide text-ink-soft">
                    GPA
                  </dt>
                  <dd className="font-semibold">{education.gpa}</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-wide text-ink-soft">
                    Honours
                  </dt>
                  <dd className="font-semibold">{education.honours}</dd>
                </div>
              </dl>
            </div>

            <h3 className="mt-6 font-pixel text-[10px] tracking-[0.16em] uppercase text-ink-soft">
              Relevant courses
            </h3>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {education.courses.map((course) => (
                <li key={course} className="chip">
                  {course}
                </li>
              ))}
            </ul>

            <h3 className="mt-6 font-pixel text-[10px] tracking-[0.16em] uppercase text-ink-soft">
              Languages
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {languages.map((language) => (
                <li
                  key={language.name}
                  className="flex items-baseline justify-between gap-4 border-b border-line pb-2"
                >
                  <span className="font-semibold">{language.name}</span>
                  <span className="text-ink-soft">
                    {language.level} · {language.detail}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div
            data-reveal
            style={{ "--reveal-delay": "120ms" } as CSSProperties}
          >
            <SectionLabel tone="pink">Skills mastery</SectionLabel>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight">
              What I work with
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {skillGroups.map((group, index) => (
                <div
                  key={group.id}
                  data-reveal
                  style={
                    {
                      "--reveal-delay": `${140 + index * 70}ms`,
                    } as CSSProperties
                  }
                >
                  <PixelWindow
                    title={group.title}
                    tone={index % 2 === 0 ? "cream" : "lime"}
                    contentClassName="p-4"
                  >
                    <ul className="flex flex-wrap gap-1.5">
                      {group.skills.map((skill) => (
                        <li key={skill} className="chip">
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </PixelWindow>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b-2 border-ink bg-sage-soft px-4 py-12 sm:px-6 md:px-8 md:py-16">
        <div data-reveal>
          <SectionLabel>Experience</SectionLabel>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight">
            Where I have worked
          </h2>
        </div>

        <ol className="mt-8 space-y-6">
          {experience.map((job, index) => (
            <li
              key={`${job.role}-${job.period}`}
              data-reveal
              style={
                { "--reveal-delay": `${index * 70}ms` } as CSSProperties
              }
              className="grid gap-3 border-t-2 border-dashed border-ink/30 pt-6 md:grid-cols-[220px_1fr] md:gap-8"
            >
              <div>
                <p className="font-pixel text-[9px] tracking-[0.12em] uppercase text-ink-soft">
                  {job.period}
                </p>
                {job.current && (
                  <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-ink/30 bg-paper px-2 py-0.5 text-[10px] font-semibold">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-mint"
                    />
                    Current
                  </span>
                )}
              </div>
              <div>
                <h3 className="font-display text-xl font-bold">
                  {job.role}
                  <span className="text-ink-soft"> · {job.company}</span>
                </h3>
                {job.mode && (
                  <p className="text-xs text-ink-soft">{job.mode}</p>
                )}
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-soft">
                  {job.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2">
                      <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-ink/60" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-b-2 border-ink px-4 py-12 sm:px-6 md:px-8 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 md:gap-14">
          <div data-reveal>
            <SectionLabel tone="sage">Trophy room</SectionLabel>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight">
              Awards &amp; certifications
            </h2>
            <ul className="mt-5 space-y-3">
              {awards.map((award) => (
                <li
                  key={award.title}
                  className="flex gap-3 rounded-lg border border-ink/25 bg-paper px-3.5 py-3"
                >
                  <span aria-hidden="true" className="mt-0.5 text-pink-deep">
                    ★
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">
                      {award.title}
                    </span>
                    <span className="text-xs text-ink-soft">{award.note}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div
            data-reveal
            style={{ "--reveal-delay": "120ms" } as CSSProperties}
          >
            <SectionLabel tone="pink">Side quests</SectionLabel>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight">
              Leadership &amp; volunteering
            </h2>
            <ul className="mt-5 space-y-4">
              {leadership.map((item) => (
                <li key={`${item.role}-${item.org}`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold">{item.role}</h3>
                    <p className="font-pixel text-[8px] tracking-[0.1em] uppercase text-ink-soft">
                      {item.period}
                    </p>
                  </div>
                  <p className="text-xs font-semibold text-ink-soft">
                    {item.org}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                    {item.note}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-ink px-4 py-14 text-cream sm:px-6 md:px-8 md:py-16">
        <div
          className="flex flex-wrap items-center justify-between gap-6"
          data-reveal
        >
          <div>
            <p className="font-pixel text-[10px] tracking-[0.2em] uppercase text-pink">
              Next level
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight">
              Let&rsquo;s build your project.
            </h2>
          </div>
          <Link
            href="/freelance"
            className="press group inline-flex items-center gap-2 rounded-full border-2 border-ink bg-pink px-5 py-3 text-sm font-bold text-ink shadow-[5px_5px_0_0_#faf8f2] focus-visible:outline-cream"
          >
            Start a request
            <ArrowRightIcon className="arrow-nudge h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
