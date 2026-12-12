import Link from "next/link";
import { site } from "@/content/site";
import { ArrowUpRightIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./icons";

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/freelance", label: "Freelance" },
];

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-ink bg-sage-soft">
      <div className="grid gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1.3fr] md:gap-8 md:px-8">
        <div>
          <p className="font-pixel text-sm tracking-[0.08em] uppercase">
            Leen<span className="text-pink-deep">.</span>
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-soft">
            {site.shortBio}
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-ink/40 bg-paper px-3 py-1.5 text-xs font-semibold">
            <span
              aria-hidden="true"
              className="availability-dot h-2 w-2 rounded-full bg-mint"
            />
            {site.availability}
          </p>
        </div>

        <nav aria-label="Footer" className="text-sm">
          <h2 className="font-pixel text-[10px] tracking-[0.16em] uppercase text-ink-soft">
            Explore
          </h2>
          <ul className="mt-3 space-y-2">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="font-medium underline-offset-4 hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="text-sm">
          <h2 className="font-pixel text-[10px] tracking-[0.16em] uppercase text-ink-soft">
            Contact
          </h2>
          <ul className="mt-3 space-y-3">
            <li>
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-2.5 font-medium underline-offset-4 hover:underline"
              >
                <MailIcon className="h-4 w-4 shrink-0" />
                {site.email}
              </a>
            </li>
            <li>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-center gap-2.5 font-medium underline-offset-4 hover:underline"
              >
                <LinkedInIcon className="h-4 w-4 shrink-0" />
                LinkedIn
                <ArrowUpRightIcon className="h-3.5 w-3.5 opacity-50" />
              </a>
            </li>
            <li>
              <a
                href={site.github}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-center gap-2.5 font-medium underline-offset-4 hover:underline"
              >
                <GitHubIcon className="h-4 w-4 shrink-0" />
                GitHub
                <ArrowUpRightIcon className="h-3.5 w-3.5 opacity-50" />
              </a>
            </li>
            <li className="pt-1 text-xs text-ink-soft">
              {site.location} · {site.timezone}
            </li>
          </ul>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/25 px-4 py-4 text-xs text-ink-soft sm:px-6 md:px-8">
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <p className="flex items-center gap-2">
          <span>Built with Next.js</span>
          <span aria-hidden="true">✦</span>
          <span>Deployed on Vercel &amp; GitHub Pages</span>
        </p>
        <a href="#main" className="font-semibold underline-offset-4 hover:underline">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
