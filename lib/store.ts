import { Redis } from "@upstash/redis";

export type StoredRequest = {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  description: string;
  budgetMin: number;
  budgetMax: number;
  currency: string;
  status: "new";
};

const LIST_KEY = "freelance_requests";

// Dev-only fallback so the site works locally before Upstash is configured.
// Serverless instances do not share memory, which is why Upstash is required
// in production.
const globalStore = globalThis as typeof globalThis & {
  __leenRequestStore?: StoredRequest[];
};

function getRedis(): Redis | null {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  return new Redis({ url, token });
}

export function isStorageConfigured() {
  return Boolean(
    process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN,
  );
}

export async function saveRequest(
  input: Omit<StoredRequest, "id" | "createdAt" | "status">,
): Promise<StoredRequest> {
  const record: StoredRequest = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    status: "new",
  };

  const redis = getRedis();
  if (redis) {
    await redis.lpush(LIST_KEY, record);
    await redis.ltrim(LIST_KEY, 0, 999);
    return record;
  }

  globalStore.__leenRequestStore = [
    record,
    ...(globalStore.__leenRequestStore ?? []),
  ];
  console.warn(
    "[store] Upstash is not configured — request kept in memory only (dev fallback).",
  );
  return record;
}

export async function listRequests(): Promise<StoredRequest[]> {
  const redis = getRedis();
  if (redis) {
    const raw = await redis.lrange<StoredRequest | string>(LIST_KEY, 0, 199);
    return raw.map((item) =>
      typeof item === "string" ? (JSON.parse(item) as StoredRequest) : item,
    );
  }
  return globalStore.__leenRequestStore ?? [];
}
