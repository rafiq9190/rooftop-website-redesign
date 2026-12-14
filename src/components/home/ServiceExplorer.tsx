"use client";

import Link from "next/link";
import { useState } from "react";
import { SiteImage } from "@/components/ui/SiteImage";
import type { Service } from "@/lib/data/types";

export function ServiceExplorer({ services }: { services: Service[] }) {
  const [active, setActive] = useState(0);
  const current = services[active];
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
      <ul className="flex flex-col" aria-label="Roofing services">
        {services.map((s, i) => {
          const on = i === active;
          return (
            <li key={s.slug}>
              <button type="button" aria-pressed={on} aria-controls="service-panel" onClick={() => setActive(i)} onMouseEnter={() => setActive(i)}
                className={`flex min-h-[58px] w-full cursor-pointer items-center gap-4 border-b border-line px-4 py-3 text-left font-display text-lg font-bold transition-colors duration-200 md:text-[19px] ${on ? "rounded-xl bg-navy-900 text-white" : "text-navy-900 hover:bg-sand/60"}`}>
                <span className="w-9 shrink-0 font-numeral text-[22px]">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1">{s.title}</span>
                <span aria-hidden="true" className={on ? "opacity-100" : "opacity-0"}>→</span>
              </button>
            </li>
          );
        })}
      </ul>
      <div id="service-panel" aria-live="polite" className="flex flex-col gap-5">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-photo">
          {services.map((s, i) => (
            <div key={s.slug} className={`absolute inset-0 transition-opacity duration-300 ${i === active ? "opacity-100" : "opacity-0"}`} aria-hidden={i !== active}>
              <SiteImage image={s.image} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" loading="lazy" />
            </div>
          ))}
          <span className="absolute top-5 left-5 rounded-full bg-navy-900 px-3.5 py-2 font-display text-sm font-bold text-white">{current.title}</span>
        </div>
        <div className="flex flex-col gap-5 md:flex-row md:items-start">
          <div className="flex flex-1 flex-col gap-3">
            <p className="text-[19px] leading-relaxed">{current.summary}</p>
            <Link href={`/services/${current.slug}`} className="link-arrow">Learn about {current.shortTitle.toLowerCase()} →</Link>
          </div>
          <div className="flex flex-col gap-1.5 rounded-[14px] bg-sand px-5 py-4 md:w-[260px]">
            <span className="font-display text-[13px] font-bold tracking-[0.06em] text-slate-600">COMMON SIGNS</span>
            <span className="text-base leading-normal">{current.signs.join(" · ")}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
