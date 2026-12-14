"use client";

import Link from "next/link";
import { useState } from "react";
import type { Problem } from "@/lib/data/types";

export function ProblemFinder({ problems }: { problems: Problem[] }) {
  const [picked, setPicked] = useState(problems[0].id);
  const r = problems.find((p) => p.id === picked) ?? problems[0];
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr_1fr] lg:gap-10">
      <div className="flex flex-col gap-3.5">
        <p className="eyebrow">Not sure what you need?</p>
        <h2 className="h2 md:text-[40px]">What&apos;s happening with your roof?</h2>
        <p className="text-lg text-slate-600">Pick the closest match. We&apos;ll point you to the right service and carry your answer into the estimate form.</p>
      </div>
      <div role="radiogroup" aria-label="Roof problem" className="grid grid-cols-2 content-start gap-3">
        {problems.map((p) => {
          const on = p.id === picked;
          return (
            <button key={p.id} type="button" role="radio" aria-checked={on} onClick={() => setPicked(p.id)}
              className={`chip min-h-[60px] text-[15px] md:text-[17px] ${on ? "chip-on" : "chip-off"}`}>{p.label}</button>
          );
        })}
      </div>
      <div aria-live="polite" className="on-dark flex flex-col gap-3 rounded-[20px] bg-navy-900 p-7 text-white">
        <span className="text-[15px] font-bold text-chartreuse-400">We&apos;d start with</span>
        <span className="font-display text-[28px] font-extrabold leading-tight">{r.title}</span>
        <span className="text-[17px] leading-normal text-mist">{r.body}</span>
        <div className="mt-auto flex flex-col gap-2.5 pt-2">
          <Link href={`/estimate?problem=${r.id}`} className="btn-primary min-h-[52px]">Start my free estimate →</Link>
          <Link href={`/services/${r.serviceSlug}`} className="link-arrow py-2 text-center text-[15px] text-white">About {r.title.toLowerCase()} →</Link>
        </div>
      </div>
    </div>
  );
}
