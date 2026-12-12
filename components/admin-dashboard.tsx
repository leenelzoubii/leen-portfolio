"use client";

import { useEffect, useState } from "react";
import { AlertIcon, ArrowUpRightIcon, CheckIcon } from "@/components/icons";
import { PixelWindow } from "@/components/pixel-window";
import { formatBudget } from "@/lib/utils";

type AdminRequest = {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  description: string;
  budgetMin: number;
  budgetMax: number;
  currency: string;
  status: string;
};

type View = "checking" | "locked" | "unlocked" | "unavailable";

export function AdminDashboard() {
  const [view, setView] = useState<View>("checking");
  const [requests, setRequests] = useState<AdminRequest[]>([]);
  const [storageConfigured, setStorageConfigured] = useState(true);
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function load() {
    try {
      const response = await fetch("/api/admin/requests", {
        cache: "no-store",
      });

      if (response.status === 401) {
        setView("locked");
        return;
      }

      if (!response.ok) {
        setView("unavailable");
        return;
      }

      const data = (await response.json()) as {
        requests?: AdminRequest[];
        storageConfigured?: boolean;
      };

      setRequests(data.requests ?? []);
      setStorageConfigured(data.storageConfigured !== false);
      setView("unlocked");
    } catch {
      setView("unavailable");
    }
  }

  useEffect(() => {
    void load();
  }, []);

  async function onLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; message?: string }
        | null;

      if (!response.ok) {
        setError(data?.message || "Login failed.");
        return;
      }

      setPassword("");
      await load();
    } catch {
      setView("unavailable");
    } finally {
      setBusy(false);
    }
  }

  async function onLogout() {
    await fetch("/api/admin/logout", { method: "POST" }).catch(() => null);
    setRequests([]);
    setView("locked");
  }

  if (view === "checking") {
    return (
      <p className="rounded-lg border border-ink/25 bg-paper px-4 py-6 text-sm text-ink-soft">
        Checking your session…
      </p>
    );
  }

  if (view === "unavailable") {
    return (
      <PixelWindow title="Server required" tone="cream">
        <p className="text-sm leading-relaxed text-ink-soft">
          The request inbox needs the server deployment (Vercel). The GitHub
          Pages mirror is a static site, so the API, email sending and this
          inbox are not available there.
        </p>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          Open the Vercel URL and sign in there.
        </p>
      </PixelWindow>
    );
  }

  if (view === "locked") {
    return (
      <form
        onSubmit={onLogin}
        className="rounded-card border-2 border-ink bg-paper p-5 shadow-pixel sm:p-7"
      >
        <h2 className="font-display text-xl font-bold">Sign in</h2>
        <p className="mt-1 text-sm text-ink-soft">
          Enter the admin password to review freelance requests.
        </p>

        <div className="mt-4 max-w-sm">
          <label htmlFor="admin-password" className="block text-sm font-semibold">
            Admin password
          </label>
          <input
            id="admin-password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "admin-password-error" : undefined}
            className="mt-1.5 w-full rounded-lg border-2 border-ink/25 bg-paper px-3 py-2.5 text-sm outline-none focus:border-ink"
          />
          {error && (
            <p
              id="admin-password-error"
              role="alert"
              className="mt-1 flex items-center gap-1 text-xs font-semibold text-danger"
            >
              <AlertIcon className="h-3.5 w-3.5" />
              {error}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={busy}
          className="press mt-5 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-pink px-5 py-2.5 text-sm font-bold shadow-pixel-sm disabled:opacity-60"
        >
          {busy ? "Signing in…" : "Open inbox"}
          <ArrowUpRightIcon className="h-4 w-4" />
        </button>
      </form>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold">
          {requests.length} request{requests.length === 1 ? "" : "s"}
          {requests.length > 0 && (
            <span className="ml-2 font-normal text-ink-soft">
              newest first
            </span>
          )}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => void load()}
            className="rounded-full border-2 border-ink bg-paper px-4 py-2 text-xs font-bold hover:bg-sage-soft"
          >
            Refresh
          </button>
          <button
            type="button"
            onClick={() => void onLogout()}
            className="rounded-full border-2 border-ink bg-paper px-4 py-2 text-xs font-bold hover:bg-sage-soft"
          >
            Sign out
          </button>
        </div>
      </div>

      {!storageConfigured && (
        <p className="mt-4 flex items-start gap-2 rounded-lg border-2 border-danger bg-danger-soft px-4 py-3 text-sm text-danger">
          <AlertIcon className="mt-0.5 h-4 w-4 shrink-0" />
          Upstash Redis is not configured, so requests are only kept in memory
          and will disappear. Add UPSTASH_REDIS_REST_URL and
          UPSTASH_REDIS_REST_TOKEN.
        </p>
      )}

      {requests.length === 0 ? (
        <p className="mt-5 rounded-lg border border-ink/25 bg-paper px-4 py-8 text-center text-sm text-ink-soft">
          No requests yet. New submissions will appear here.
        </p>
      ) : (
        <ul className="mt-5 space-y-4">
          {requests.map((item) => (
            <li
              key={item.id}
              className="rounded-card border-2 border-ink bg-paper p-4 shadow-pixel-sm sm:p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-display text-lg font-bold">{item.name}</p>
                  <a
                    href={`mailto:${item.email}`}
                    className="text-sm text-ink-soft underline-offset-4 hover:underline"
                  >
                    {item.email}
                  </a>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">
                    {formatBudget(item.budgetMin, item.budgetMax, item.currency)}
                  </p>
                  <p className="text-xs text-ink-soft">
                    {new Date(item.createdAt).toLocaleString("en-GB", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </p>
                </div>
              </div>

              <p className="mt-3 border-t border-line pt-3 text-sm leading-relaxed whitespace-pre-wrap text-ink-soft">
                {item.description}
              </p>

              <div className="mt-3 flex items-center justify-between gap-3">
                <span className="font-pixel text-[8px] tracking-[0.1em] uppercase text-ink-soft">
                  {item.id.slice(0, 8)}
                </span>
                <a
                  href={`mailto:${item.email}?subject=${encodeURIComponent(
                    "Re: your project request",
                  )}`}
                  className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-sage-soft px-4 py-2 text-xs font-bold"
                >
                  <CheckIcon className="h-3.5 w-3.5" />
                  Reply by email
                </a>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
