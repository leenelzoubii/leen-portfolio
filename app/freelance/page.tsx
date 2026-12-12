import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { ArrowUpRightIcon, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/icons";
import { FreelanceForm } from "@/components/freelance-form";
import { PixelWindow } from "@/components/pixel-window";
import { SectionLabel } from "@/components/section-label";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Freelance requests",
  description:
    "Request a data science, AI, NLP, computer vision or data analysis project. Describe your project and budget — you will get a confirmation email and a personal reply.",
};

const steps = [
  {
    title: "Describe the project",
    body: "Tell me what you are building, what data or design work you need, and the budget range you have in mind.",
  },
  {
    title: "Get a confirmation",
    body: "An automatic confirmation email lands in your inbox the moment the form is sent.",
  },
  {
    title: "Personal reply",
    body: "I read every request and reply personally within 2–3 business days.",
  },
  {
    title: "Scope & delivery",
    body: "If it is a fit, we agree on scope, timeline and price before any work starts.",
  },
];

const goodFits = [
  "NLP and LLM applications (RAG, classification, extraction)",
  "Computer vision and video analysis",
  "Data cleaning, analysis and dashboards",
  "Healthcare and research data projects",
  "Web interfaces for data products",
  "Visual design for technical products",
];

export default function FreelancePage() {
  return (
    <>
      <section className="paper-grid border-b-2 border-ink px-4 py-12 sm:px-6 md:px-8 md:py-16">
        <div className="hero-in" style={{ animationDelay: "0ms" }}>
          <SectionLabel tone="pink">Level 03 — New quest</SectionLabel>
        </div>
        <h1
          className="hero-in mt-4 max-w-3xl font-display text-4xl leading-[1.02] font-bold tracking-[-0.03em] sm:text-5xl lg:text-6xl"
          style={{ animationDelay: "70ms" }}
        >
          Tell me about{" "}
          <span className="highlight highlight-pink">your project</span>.
        </h1>
        <p
          className="hero-in mt-5 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg"
          style={{ animationDelay: "140ms" }}
        >
          Share the problem, the outcome you want and your budget range. You
          will receive an automatic confirmation email, and I will reply
          personally if I can help.
        </p>
      </section>

      <div className="grid gap-10 px-4 py-10 sm:px-6 md:px-8 md:py-14 lg:grid-cols-[1fr_340px] lg:gap-12">
        <div className="hero-in" style={{ animationDelay: "200ms" }}>
          <FreelanceForm />
          <p className="mt-4 text-xs leading-relaxed text-ink-soft">
            Your details are used only to reply to this request. They are stored
            privately and are never shared or added to a mailing list. Prefer
            email? Write to{" "}
            <a
              href={`mailto:${site.email}`}
              className="font-semibold text-ink underline underline-offset-4"
            >
              {site.email}
            </a>
            .
          </p>
        </div>

        <aside
          className="space-y-5"
          style={{ "--reveal-delay": "120ms" } as CSSProperties}
          data-reveal
        >
          <PixelWindow title="How it works" tone="sage" contentClassName="p-4">
            <ol className="space-y-3 text-sm">
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-ink/40 bg-cream font-pixel text-[9px]"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block font-semibold">{step.title}</span>
                    <span className="block text-ink-soft">{step.body}</span>
                  </span>
                </li>
              ))}
            </ol>
          </PixelWindow>

          <div className="rounded-card border-2 border-ink bg-paper p-4 shadow-pixel-sm">
            <h2 className="font-pixel text-[9px] tracking-[0.14em] uppercase text-ink-soft">
              Prefer to talk directly?
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-2.5 font-semibold underline-offset-4 hover:underline"
                >
                  <MailIcon className="h-4 w-4" />
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex items-center gap-2.5 font-semibold underline-offset-4 hover:underline"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  LinkedIn
                  <ArrowUpRightIcon className="h-3.5 w-3.5 opacity-50" />
                </a>
              </li>
              <li>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex items-center gap-2.5 font-semibold underline-offset-4 hover:underline"
                >
                  <GitHubIcon className="h-4 w-4" />
                  GitHub
                  <ArrowUpRightIcon className="h-3.5 w-3.5 opacity-50" />
                </a>
              </li>
            </ul>
          </div>

          <div className="rounded-card border border-ink/25 bg-sage-soft p-4">
            <h2 className="font-pixel text-[9px] tracking-[0.14em] uppercase text-ink-soft">
              Good fit for
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {goodFits.map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-ink/60" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </>
  );
}
