"use client";

import { useState } from "react";
import { SiteImage } from "@/components/ui/SiteImage";
import type { Project } from "@/lib/data/types";

type Cat = { id: "all" | Project["category"]; label: string };
const catLabel: Record<Project["category"], string> = { reroof: "Re-roof", repair: "Leak repair", storm: "Storm damage", commercial: "Commercial" };

export function ProjectGrid({ projects, categories, headingId }: { projects: Project[]; categories: Cat[]; headingId?: string }) {
  const [filter, setFilter] = useState<Cat["id"]>("all");
  const shown = projects.filter((p) => filter === "all" || p.category === filter);
  return (
    <div className="flex flex-col gap-8">
      <div role="group" aria-label="Filter projects by type" className="-mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
        {categories.map((c) => {
          const on = c.id === filter;
          return (
            <button key={c.id} type="button" aria-pressed={on} onClick={() => setFilter(c.id)}
              className={`min-h-11 shrink-0 cursor-pointer rounded-full border-2 px-4 font-display text-[15px] font-bold transition-colors duration-200 ${on ? "border-navy-900 bg-navy-900 text-white" : "border-stone bg-white hover:border-navy-900"}`}>
              {c.label}
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">{shown.length} projects shown</p>
      <ul aria-labelledby={headingId} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((p) => (
          <li key={p.slug}>
            <article className="flex h-full flex-col overflow-hidden rounded-[18px] border border-line bg-white">
              <div className="relative aspect-[4/3] bg-photo">
                <SiteImage image={p.image} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                {p.sample && <span className="absolute top-3.5 left-3.5 rounded-full bg-cream px-2.5 py-1 font-display text-[11px] font-bold tracking-[0.04em]">SAMPLE PROJECT</span>}
              </div>
              <div className="flex flex-1 flex-col gap-1.5 px-5 pt-4 pb-5">
                <p className="text-sm font-semibold text-slate-600">{catLabel[p.category]} · {p.location}</p>
                <h3 className="text-xl font-extrabold leading-snug">{p.title}</h3>
                <dl className="text-[15px] text-slate-600">
                  <div><dt className="inline">Material: </dt><dd className="inline">{p.material}</dd></div>
                  <div><dt className="inline">Scope: </dt><dd className="inline">{p.scope}</dd></div>
                </dl>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
