"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { ArrowUpRightIcon, CloseIcon, MenuIcon } from "./icons";
import { SocialIcons } from "./social-icons";

const NAV = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/freelance", label: "Freelance" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-cream/95 backdrop-blur-sm">
      <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 md:h-[74px] md:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-md border-2 border-ink bg-pink font-pixel text-[10px] leading-none shadow-pixel-sm"
          >
            LZ
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-pixel text-[10px] tracking-[0.1em] uppercase sm:text-[11px]">
              Leen El Zoubi
            </span>
            <span className="text-[10px] font-medium tracking-[0.18em] text-ink-soft uppercase">
              Data · AI · Design
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "nav-link rounded-full px-3.5 py-2 text-sm font-semibold transition-colors hover:bg-sage-soft",
                isActive(item.href) && "bg-sage-soft",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <SocialIcons size="sm" className="hidden sm:flex" />
          <span
            aria-hidden="true"
            className="hidden h-6 w-px bg-line sm:block"
          />
          <Link
            href="/freelance"
            className="press hidden items-center gap-1.5 rounded-full border-2 border-ink bg-pink px-4 py-2 text-sm font-bold shadow-pixel-sm md:inline-flex"
          >
            Start a project
            <ArrowUpRightIcon className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 items-center justify-center rounded-md border-2 border-ink bg-paper shadow-pixel-sm lg:hidden"
          >
            {open ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        inert={!open}
        className={cn(
          "grid overflow-hidden border-ink bg-cream transition-[grid-template-rows,opacity] duration-300 ease-out lg:hidden",
          open
            ? "grid-rows-[1fr] border-t-2 opacity-100"
            : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="px-4 pb-5 pt-3 sm:px-6">
            <nav aria-label="Mobile" className="flex flex-col">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "flex items-center justify-between border-b border-line py-3 text-base font-semibold",
                    isActive(item.href) && "text-pink-deep",
                  )}
                >
                  {item.label}
                  <ArrowUpRightIcon className="h-4 w-4 opacity-50" />
                </Link>
              ))}
              <Link
                href="/"
                className="flex items-center justify-between border-b border-line py-3 text-base font-semibold"
              >
                Home
                <ArrowUpRightIcon className="h-4 w-4 opacity-50" />
              </Link>
            </nav>
            <div className="mt-4 flex items-center justify-between">
              <SocialIcons />
              <Link
                href="/freelance"
                className="press inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-pink px-4 py-2 text-sm font-bold shadow-pixel-sm"
              >
                Start a project
                <ArrowUpRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
