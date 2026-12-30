import { SITE_URL } from "@/lib/site-url";

const PROJECT_ID = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
const API_KEY = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;

function decodeValue(value) {
  if (!value || typeof value !== "object") return value;
  if ("stringValue" in value) return value.stringValue;
  if ("integerValue" in value) return Number(value.integerValue);
  if ("doubleValue" in value) return value.doubleValue;
  if ("booleanValue" in value) return value.booleanValue;
  if ("timestampValue" in value) return value.timestampValue;
  if ("nullValue" in value) return null;
  if ("arrayValue" in value) return (value.arrayValue.values || []).map(decodeValue);
  if ("mapValue" in value) return decodeFields(value.mapValue.fields || {});
  return value;
}

function decodeFields(fields = {}) {
  return Object.fromEntries(Object.entries(fields).map(([key, value]) => [key, decodeValue(value)]));
}

async function runPublishedQuery(filters) {
  if (!PROJECT_ID) return [];
  const url = new URL(`https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents:runQuery`);
  if (API_KEY) url.searchParams.set("key", API_KEY);
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: "posts" }],
        where: filters.length === 1 ? filters[0] : {
          compositeFilter: { op: "AND", filters }
        }
      }
    }),
    next: { revalidate: 60 }
  });
  if (!response.ok) {
    console.error("Published blog query failed:", response.status);
    return [];
  }
  const rows = await response.json();
  return rows
    .filter((row) => row.document?.name)
    .map((row) => {
      const fields = decodeFields(row.document.fields);
      return { id: row.document.name.split("/").pop(), ...fields };
    });
}

function fieldFilter(fieldPath, value) {
  return {
    fieldFilter: {
      field: { fieldPath },
      op: "EQUAL",
      value: { stringValue: value }
    }
  };
}

export async function getServerPublishedPosts() {
  const posts = await runPublishedQuery([fieldFilter("status", "published")]);
  return posts.sort((a, b) => {
    const dateA = Date.parse(a.publishedAt || a.createdAt || a.updatedAt || 0) || 0;
    const dateB = Date.parse(b.publishedAt || b.createdAt || b.updatedAt || 0) || 0;
    return dateB - dateA;
  });
}

export async function getServerPublishedPostBySlug(slug) {
  if (!slug) return null;
  const posts = await runPublishedQuery([
    fieldFilter("status", "published"),
    fieldFilter("slug", slug)
  ]);
  return posts[0] || null;
}

export function getPostDate(post) {
  const raw = post?.publishedAt || post?.createdAt || post?.updatedAt;
  if (!raw) return null;
  const date = new Date(raw);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function estimateReadingTime(content = "") {
  const words = String(content).trim().split(/\\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

export function absoluteBlogUrl(slug) {
  return `${SITE_URL}/blog/${encodeURIComponent(slug)}`;
}
