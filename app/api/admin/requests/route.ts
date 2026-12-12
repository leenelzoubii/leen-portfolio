import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/admin-auth";
import { isStorageConfigured, listRequests } from "@/lib/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const cookieStore = await cookies();
  const authorised = verifySessionToken(
    cookieStore.get(SESSION_COOKIE)?.value,
  );

  if (!authorised) {
    return NextResponse.json(
      { ok: false, message: "Not signed in." },
      { status: 401 },
    );
  }

  try {
    const requests = await listRequests();
    return NextResponse.json({
      ok: true,
      storageConfigured: isStorageConfigured(),
      requests,
    });
  } catch (error) {
    console.error("[admin] could not list requests", error);
    return NextResponse.json(
      { ok: false, message: "Could not load requests." },
      { status: 500 },
    );
  }
}
