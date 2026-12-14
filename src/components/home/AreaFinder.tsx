"use client";

import Link from "next/link";
import { useId, useState } from "react";
import type { ServiceArea } from "@/lib/data/types";

export function AreaFinder({ areas, phone }: { areas: ServiceArea[]; phone: string }) {
  const [q, setQ] = useState("");
  const id = useId();
  const query = q.trim().toLowerCase();
  const hits = query ? areas.filter((a) => a.name.toLowerCase().includes(query) || a.zipCodes.includes(query)) : [];
  return (
    <div className="flex flex-col gap-4">
      <label htmlFor={id} className="field-label">Search your city or neighbourhood</label>
      <input id={id} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. Kyle, Lakeway, Oak Hill" autoComplete="address-level2" className="field-input" />
      <div aria-live="polite" className="min-h-6">
        {!query && <p className="text-base text-slate-600">Type a city to check. We serve the cities below and the areas around them.</p>}
        {query && hits.length > 0 && (
          <p className="rounded-xl bg-success-tint px-4 py-3 font-bold text-success">
            ✓ Yes, J-Conn serves {hits[0].name}. <Link href="/estimate" className="text-success">Request your free estimate →</Link>
          </p>
        )}
        {query && hits.length === 0 && (
          <p className="rounded-xl bg-white px-4 py-3 font-semibold">That area isn&apos;t on our list yet. Call {phone} and we&apos;ll tell you if we can help.</p>
        )}
      </div>
      <ul className="flex flex-wrap gap-2" aria-label="Cities served">
        {areas.map((a) => {
          const on = query && a.name.toLowerCase().includes(query);
          return (
            <li key={a.slug}>
              <Link href={`/service-areas/${a.slug}`} className={`inline-flex min-h-10 items-center rounded-full px-3.5 text-[15px] font-semibold no-underline ${on ? "bg-navy-900 text-white" : "border border-stone bg-white text-navy-900 hover:border-navy-900"}`}>{a.name}</Link>
            </li>
          );
        })}
      </ul>
      <p className="text-sm text-slate-600">City list from J-Conn&apos;s current website. ZIP-level coverage to be confirmed.</p>
    </div>
  );
}
