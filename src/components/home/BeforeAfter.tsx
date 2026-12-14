"use client";

import { useCallback, useRef, useState } from "react";
import { SiteImage } from "@/components/ui/SiteImage";
import type { ImageRef } from "@/lib/data/types";

/**
 * Accessible comparison slider: pointer drag on the image, a native range input
 * (keyboard + screen readers), and Before/After buttons as single-tap alternatives.
 */
export function BeforeAfter({ before, after }: { before: ImageRef; after: ImageRef }) {
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const fromPointer = useCallback((clientX: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.round(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100))));
  }, []);

  return (
    <div className="flex flex-col gap-3.5">
      <div
        ref={box}
        className="relative aspect-[4/3] touch-pan-y select-none overflow-hidden rounded-[20px] bg-photo md:aspect-[16/10]"
        onPointerDown={(e) => { dragging.current = true; e.currentTarget.setPointerCapture(e.pointerId); fromPointer(e.clientX); }}
        onPointerMove={(e) => dragging.current && fromPointer(e.clientX)}
        onPointerUp={() => { dragging.current = false; }}
        onPointerCancel={() => { dragging.current = false; }}
      >
        <SiteImage image={after} fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" draggable={false} />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <SiteImage image={before} fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" draggable={false} />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 -ml-0.5 flex w-1 items-center justify-center bg-white" style={{ left: `${pos}%` }}>
          <span className="flex size-11 shrink-0 cursor-ew-resize items-center justify-center rounded-full border-[3px] border-navy-900 bg-chartreuse-400 text-base font-extrabold">⇆</span>
        </div>
        <span className="absolute bottom-4 left-4 rounded-full bg-navy-900 px-3 py-1.5 text-sm font-bold text-white">Before</span>
        <span className="absolute right-4 bottom-4 rounded-full bg-chartreuse-400 px-3 py-1.5 text-sm font-bold text-navy-900">After</span>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex min-w-[240px] flex-1 items-center gap-3.5 text-[15px] text-slate-600">
          <span>Compare</span>
          <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))}
            aria-label="Before and after comparison" aria-valuetext={`${pos}% before image shown`} className="h-11 flex-1 accent-navy-900" />
        </label>
        <button type="button" onClick={() => setPos(100)} className="btn-outline min-h-11 px-4 text-[15px]">Show before</button>
        <button type="button" onClick={() => setPos(0)} className="btn-navy min-h-11 px-4 text-[15px]">Show after</button>
      </div>
    </div>
  );
}
