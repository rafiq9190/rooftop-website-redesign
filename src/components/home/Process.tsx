import { DrawLine } from "@/components/motion/DrawLine";

const steps = [
  { t: "Request an estimate", d: "Call or use the online form. Add photos if you have them." },
  { t: "Property inspection", d: "An estimator looks at the roof, attic and flashing, and photographs what they find." },
  { t: "Review the proposal", d: "A written estimate, with proof of insurance. Take your time, there's no pressure." },
  { t: "Roofing work", d: "A clean-cut, experienced crew in marked J-Conn trucks." },
  { t: "Final walkthrough", d: "We check the work with you, and payment is due once the job is complete." },
];

export function Process() {
  return (
    <section aria-labelledby="process-title" className="on-dark bg-navy-900 text-white">
      <div className="container-site flex flex-col gap-12 py-16 md:py-[104px]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex max-w-[640px] flex-col gap-3">
            <p className="eyebrow text-chartreuse-400">How it works</p>
            <h2 id="process-title" className="h2">Five steps, no surprises</h2>
          </div>
          <p className="text-sm text-mist-dim">Proposed workflow, to be confirmed with J-Conn</p>
        </div>
        <div className="relative">
          <div aria-hidden="true" className="absolute top-0 right-0 left-0 hidden h-[3px] bg-navy-line lg:block" />
          <DrawLine className="absolute top-0 right-0 left-0 hidden h-[3px] bg-chartreuse-400 lg:block" />
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-7">
            {steps.map((s, i) => (
              <li key={s.t} className="flex flex-col gap-3 border-l-[3px] border-navy-line pl-5 lg:border-l-0 lg:pt-6 lg:pl-0">
                <span className="font-numeral text-[44px] font-bold leading-none text-chartreuse-400">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-xl font-extrabold">{s.t}</h3>
                <p className="text-base leading-normal text-mist">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
