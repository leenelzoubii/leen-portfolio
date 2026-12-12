"use client";

import { useState } from "react";
import {
  AlertIcon,
  ArrowUpRightIcon,
  CheckIcon,
} from "@/components/icons";
import { PixelWindow } from "@/components/pixel-window";
import { site } from "@/content/site";
import {
  CURRENCIES,
  baseRequestSchema,
  requestSchema,
  toFieldErrors,
  type FieldErrors,
} from "@/lib/validation";
import { cn } from "@/lib/utils";

type Values = {
  name: string;
  email: string;
  description: string;
  budgetMin: string;
  budgetMax: string;
  currency: string;
  website: string;
};

type Status = "idle" | "submitting" | "success" | "error";

const EMPTY: Values = {
  name: "",
  email: "",
  description: "",
  budgetMin: "",
  budgetMax: "",
  currency: "USD",
  website: "",
};

const FIELD_ORDER = [
  "name",
  "email",
  "description",
  "budgetMin",
  "budgetMax",
  "currency",
] as const;

const inputBase =
  "mt-1.5 w-full rounded-lg border-2 bg-paper px-3 py-2.5 text-sm text-ink outline-none transition-colors placeholder:text-ink-soft/60 focus:border-ink focus-visible:outline-none";

function inputClass(hasError: boolean) {
  return cn(inputBase, hasError ? "border-danger" : "border-ink/25");
}

export function FreelanceForm() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [confirmationSent, setConfirmationSent] = useState(true);
  const [submittedEmail, setSubmittedEmail] = useState("");

  const formEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
  const usingMirrorEndpoint = Boolean(formEndpoint);

  function update(field: keyof Values, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field as keyof FieldErrors]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  }

  function validateOnBlur(field: (typeof FIELD_ORDER)[number]) {
    const parser =
      baseRequestSchema.shape[field as keyof typeof baseRequestSchema.shape];
    const result = parser.safeParse(values[field]);
    setErrors((current) => ({
      ...current,
      [field]: result.success ? undefined : result.error.issues[0]?.message,
    }));
  }

  function focusFirstError(nextErrors: FieldErrors) {
    const first = FIELD_ORDER.find((field) => nextErrors[field]);
    if (!first) return;
    document.getElementById(first)?.focus();
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerMessage("");

    const parsed = requestSchema.safeParse(values);
    if (!parsed.success) {
      const nextErrors = toFieldErrors(parsed.error);
      setErrors(nextErrors);
      setStatus("idle");
      focusFirstError(nextErrors);
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch(formEndpoint || "/api/request", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(parsed.data),
      });

      const payload = (await response.json().catch(() => null)) as
        | {
            ok?: boolean;
            errors?: FieldErrors;
            message?: string;
            confirmationSent?: boolean;
          }
        | null;

      if (!response.ok || payload?.ok === false) {
        if (payload?.errors) {
          setErrors(payload.errors);
          focusFirstError(payload.errors);
        }
        throw new Error(
          payload?.message ||
            "The request could not be sent. Please try again in a moment.",
        );
      }

      setConfirmationSent(
        usingMirrorEndpoint ? false : payload?.confirmationSent !== false,
      );
      setSubmittedEmail(parsed.data.email);
      setStatus("success");
      setValues(EMPTY);
      setErrors({});
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      setStatus("error");
      const message =
        error instanceof Error ? error.message : "Something went wrong.";
      // A missing endpoint (static mirror) or an unconfigured deployment can
      // never deliver the request, so always point at the email fallback.
      setServerMessage(
        message === "The request could not be sent. Please try again in a moment."
          ? `The request could not be sent. Please email me directly at ${site.email}.`
          : message,
      );
    }
  }

  if (status === "success") {
    return (
      <div role="status" aria-live="polite">
        <PixelWindow title="Quest accepted" tone="lime">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-mint text-cream">
              <CheckIcon className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-display text-2xl font-bold">
                Request received
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {confirmationSent ? (
                  <>
                    A confirmation email is on its way to{" "}
                    <strong className="text-ink">{submittedEmail}</strong>.
                  </>
                ) : (
                  <>
                    Your request was submitted. I will reply to{" "}
                    <strong className="text-ink">{submittedEmail}</strong>{" "}
                    personally.
                  </>
                )}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                I usually reply within 2–3 business days. If it is urgent, you
                can also reach me at{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="font-semibold text-ink underline underline-offset-4"
                >
                  {site.email}
                </a>
                .
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="press mt-4 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-paper px-4 py-2 text-sm font-bold shadow-pixel-sm"
              >
                Send another request
              </button>
            </div>
          </div>
        </PixelWindow>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-card border-2 border-ink bg-paper p-5 shadow-pixel sm:p-7"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold">
            Your name <span aria-hidden="true">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            onBlur={() => validateOnBlur("name")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            aria-required="true"
            className={inputClass(Boolean(errors.name))}
            placeholder="Amina Hassan"
          />
          {errors.name && (
            <p
              id="name-error"
              className="mt-1 flex items-center gap-1 text-xs font-semibold text-danger"
            >
              <AlertIcon className="h-3.5 w-3.5" />
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-semibold">
            Email address <span aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            onBlur={() => validateOnBlur("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={
              errors.email ? "email-error" : "email-hint"
            }
            aria-required="true"
            className={inputClass(Boolean(errors.email))}
            placeholder="you@company.com"
          />
          {errors.email ? (
            <p
              id="email-error"
              className="mt-1 flex items-center gap-1 text-xs font-semibold text-danger"
            >
              <AlertIcon className="h-3.5 w-3.5" />
              {errors.email}
            </p>
          ) : (
            <p id="email-hint" className="mt-1 text-xs text-ink-soft">
              The confirmation email is sent here.
            </p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="description" className="block text-sm font-semibold">
          Project description <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          rows={6}
          value={values.description}
          onChange={(event) => update("description", event.target.value)}
          onBlur={() => validateOnBlur("description")}
          aria-invalid={Boolean(errors.description)}
          aria-describedby={
            errors.description ? "description-error" : "description-hint"
          }
          aria-required="true"
          className={inputClass(Boolean(errors.description))}
          placeholder="What are you building? What data, models or design work do you need? Share goals, deadlines and any links."
        />
        {errors.description ? (
          <p
            id="description-error"
            className="mt-1 flex items-center gap-1 text-xs font-semibold text-danger"
          >
            <AlertIcon className="h-3.5 w-3.5" />
            {errors.description}
          </p>
        ) : (
          <p id="description-hint" className="mt-1 text-xs text-ink-soft">
            {values.description.length}/4000 characters · at least 30 to send.
          </p>
        )}
      </div>

      <fieldset className="mt-5">
        <legend className="text-sm font-semibold">
          Budget range <span aria-hidden="true">*</span>
        </legend>
        <p className="mt-0.5 text-xs text-ink-soft">
          Whole numbers in the currency you prefer. A range is fine.
        </p>

        <div className="mt-2 grid gap-3 sm:grid-cols-3">
          <div>
            <label
              htmlFor="budgetMin"
              className="block text-xs font-semibold text-ink-soft"
            >
              Minimum
            </label>
            <input
              id="budgetMin"
              name="budgetMin"
              type="number"
              inputMode="numeric"
              min={1}
              step={1}
              value={values.budgetMin}
              onChange={(event) => update("budgetMin", event.target.value)}
              onBlur={() => validateOnBlur("budgetMin")}
              aria-invalid={Boolean(errors.budgetMin)}
              aria-describedby={
                errors.budgetMin ? "budgetMin-error" : undefined
              }
              aria-required="true"
              className={inputClass(Boolean(errors.budgetMin))}
              placeholder="500"
            />
            {errors.budgetMin && (
              <p
                id="budgetMin-error"
                className="mt-1 flex items-center gap-1 text-xs font-semibold text-danger"
              >
                <AlertIcon className="h-3.5 w-3.5" />
                {errors.budgetMin}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="budgetMax"
              className="block text-xs font-semibold text-ink-soft"
            >
              Maximum
            </label>
            <input
              id="budgetMax"
              name="budgetMax"
              type="number"
              inputMode="numeric"
              min={1}
              step={1}
              value={values.budgetMax}
              onChange={(event) => update("budgetMax", event.target.value)}
              onBlur={() => validateOnBlur("budgetMax")}
              aria-invalid={Boolean(errors.budgetMax)}
              aria-describedby={
                errors.budgetMax ? "budgetMax-error" : undefined
              }
              aria-required="true"
              className={inputClass(Boolean(errors.budgetMax))}
              placeholder="1500"
            />
            {errors.budgetMax && (
              <p
                id="budgetMax-error"
                className="mt-1 flex items-center gap-1 text-xs font-semibold text-danger"
              >
                <AlertIcon className="h-3.5 w-3.5" />
                {errors.budgetMax}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="currency"
              className="block text-xs font-semibold text-ink-soft"
            >
              Currency
            </label>
            <select
              id="currency"
              name="currency"
              value={values.currency}
              onChange={(event) => update("currency", event.target.value)}
              className={inputClass(false)}
            >
              {CURRENCIES.map((currency) => (
                <option key={currency} value={currency}>
                  {currency}
                </option>
              ))}
            </select>
          </div>
        </div>
      </fieldset>

      {/* Honeypot — hidden from people, catches bots. */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(event) => update("website", event.target.value)}
        />
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="mt-5 rounded-lg border-2 border-danger bg-danger-soft px-4 py-3 text-sm text-danger"
        >
          <p className="flex items-center gap-2 font-semibold">
            <AlertIcon className="h-4 w-4" />
            Your request could not be sent.
          </p>
          <p className="mt-1">{serverMessage}</p>
          <p className="mt-1">
            You can also email me directly at{" "}
            <a
              href={`mailto:${site.email}`}
              className="font-semibold underline underline-offset-2"
            >
              {site.email}
            </a>
            .
          </p>
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="press inline-flex items-center gap-2 rounded-full border-2 border-ink bg-pink px-6 py-3 text-sm font-bold shadow-pixel-sm disabled:cursor-wait disabled:opacity-60"
        >
          {status === "submitting" ? "Sending…" : "Send request"}
          <ArrowUpRightIcon className="h-4 w-4" />
        </button>
        <p className="text-xs text-ink-soft">
          You will get a confirmation email. I reply personally within 2–3
          business days.
        </p>
      </div>
    </form>
  );
}
