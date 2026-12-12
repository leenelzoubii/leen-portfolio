import type { Metadata } from "next";
import { AdminDashboard } from "@/components/admin-dashboard";
import { SectionLabel } from "@/components/section-label";

export const metadata: Metadata = {
  title: "Request inbox",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <section className="px-4 py-12 sm:px-6 md:px-8 md:py-16">
      <SectionLabel tone="cream">Private</SectionLabel>
      <h1 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
        Request inbox
      </h1>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft">
        Every freelance request is stored here, newest first, so you can reply
        personally. This page is not linked from the site and is excluded from
        search engines.
      </p>

      <div className="mt-8 max-w-3xl">
        <AdminDashboard />
      </div>
    </section>
  );
}
