import { NextResponse } from "next/server";
import { mkdir, appendFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { estimateSchema, MAX_PHOTO_BYTES, MAX_PHOTOS, PHOTO_TYPES } from "@/lib/estimate-schema";

/**
 * ISOLATED DEMO BACKEND (WEB-01-T09)
 * - Validates the request with the same Zod schema as the form.
 * - Stores it locally (.data/estimates.jsonl + .data/uploads) or in memory where the
 *   filesystem is read-only.
 * - NEVER forwards anything to J-Conn: no email, no webhook, no CRM.
 */

export const runtime = "nodejs";

const memoryStore: unknown[] = [];
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > LIMIT;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (rateLimited(ip)) return NextResponse.json({ error: "Too many requests. Please wait a few minutes." }, { status: 429 });

  let form: FormData;
  try { form = await req.formData(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }

  let payload: unknown;
  try { payload = JSON.parse(String(form.get("payload") ?? "")); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }

  const parsed = estimateSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: "Some answers need another look.", issues: parsed.error.issues.map((i) => ({ path: i.path.join("."), message: i.message })) }, { status: 422 });
  }
  if (parsed.data.company) return NextResponse.json({ reference: "DEMO-IGNORED" }); // honeypot tripped: pretend success

  const photos = form.getAll("photos").filter((f): f is File => f instanceof File);
  if (photos.length > MAX_PHOTOS) return NextResponse.json({ error: `Please send at most ${MAX_PHOTOS} photos.` }, { status: 413 });
  for (const f of photos) {
    if (!PHOTO_TYPES.includes(f.type) || f.size > MAX_PHOTO_BYTES) return NextResponse.json({ error: `"${f.name}" isn't a supported photo under 10 MB.` }, { status: 415 });
  }

  const d = new Date();
  const reference = `DEMO-${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}-${randomUUID().slice(0, 4).toUpperCase()}`;
  const record = { reference, receivedAt: d.toISOString(), ...parsed.data, photos: photos.map((p) => ({ name: p.name, size: p.size, type: p.type })) };

  try {
    const dir = path.join(process.cwd(), ".data");
    await mkdir(path.join(dir, "uploads", reference), { recursive: true });
    await appendFile(path.join(dir, "estimates.jsonl"), JSON.stringify(record) + "\n");
    await Promise.all(photos.map(async (p, i) => {
      const ext = p.type.split("/")[1]?.replace("jpeg", "jpg") ?? "bin";
      await writeFile(path.join(dir, "uploads", reference, `photo-${i + 1}.${ext}`), Buffer.from(await p.arrayBuffer()));
    }));
  } catch {
    memoryStore.push(record); // read-only hosting: keep in memory for the demo session
  }

  return NextResponse.json({ reference }, { status: 201 });
}
