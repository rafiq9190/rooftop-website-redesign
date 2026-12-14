import { PlusIcon } from "@/components/ui/icons";
import type { Faq } from "@/lib/data/types";

/** Native <details>: keyboard and screen-reader support built in, works without JS. */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="flex flex-col">
      {faqs.map((f, i) => (
        <details key={f.q} className="group border-b border-line" open={i === 0}>
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-lg font-bold md:text-[19px] [&::-webkit-details-marker]:hidden">
            {f.q}
            <PlusIcon className="shrink-0 transition-transform duration-200 group-open:rotate-45" />
          </summary>
          <p className="max-w-[720px] pb-5 text-[17px] leading-relaxed text-slate-600">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
