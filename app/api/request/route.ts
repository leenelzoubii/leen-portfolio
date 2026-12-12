import { NextResponse } from "next/server";
import {
  isEmailConfigured,
  sendConfirmation,
  sendOwnerNotification,
} from "@/lib/email";
import { isStorageConfigured, saveRequest } from "@/lib/store";
import { requestSchema, toFieldErrors } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);

  if (hits.size > 5_000) {
    for (const [key, times] of hits) {
      if (times.every((time) => now - time >= WINDOW_MS)) hits.delete(key);
    }
  }

  return recent.length > MAX_PER_WINDOW;
}

export async function POST(request: Request) {
  // Never accept a request that cannot be delivered or stored. In development
  // the in-memory store and skipped emails are acceptable; in production they
  // are not, so fail loudly with a useful fallback instead.
  if (
    process.env.NODE_ENV === "production" &&
    (!isEmailConfigured() || !isStorageConfigured())
  ) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "The request form is not fully configured on this deployment yet. Please email me directly instead — the address is shown in the footer and on the freelance page.",
      },
      { status: 503 },
    );
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json(
      { ok: false, message: "Expected a JSON request body." },
      { status: 415 },
    );
  }

  const ip = (request.headers.get("x-forwarded-for") ?? "unknown")
    .split(",")[0]
    .trim();

  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Too many requests from this network. Please wait a few minutes or email me directly.",
      },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Could not read the request body." },
      { status: 400 },
    );
  }

  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please check the highlighted fields and try again.",
        errors: toFieldErrors(parsed.error),
      },
      { status: 422 },
    );
  }

  // Honeypot filled in → almost certainly a bot. Pretend success.
  if (parsed.data.website) {
    return NextResponse.json({ ok: true, confirmationSent: true });
  }

  const { name, email, description, budgetMin, budgetMax, currency } =
    parsed.data;

  let record;
  try {
    record = await saveRequest({
      name,
      email,
      description,
      budgetMin,
      budgetMax,
      currency,
    });
  } catch (error) {
    console.error("[request] could not store request", error);
    return NextResponse.json(
      {
        ok: false,
        message:
          "Your request could not be saved right now. Please email me directly instead.",
      },
      { status: 500 },
    );
  }

  const mail = {
    id: record.id,
    createdAt: record.createdAt,
    name,
    email,
    description,
    budgetMin,
    budgetMax,
    currency,
  };

  const [confirmation, notification] = await Promise.allSettled([
    sendConfirmation(mail),
    sendOwnerNotification(mail),
  ]);

  if (confirmation.status === "rejected") {
    console.error("[request] confirmation email failed", confirmation.reason);
  }
  if (notification.status === "rejected") {
    console.error("[request] owner notification failed", notification.reason);
  }

  return NextResponse.json({
    ok: true,
    id: record.id,
    confirmationSent: confirmation.status === "fulfilled",
    notified: notification.status === "fulfilled",
  });
}
