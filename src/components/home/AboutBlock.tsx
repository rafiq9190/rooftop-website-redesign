import { SiteImage } from "@/components/ui/SiteImage";
import { images } from "@/content/images";
import { business } from "@/content/site";

export const roofingChecklist = [
  "A permanent local address you can visit",
  "Proof of insurance with the written estimate",
  "Marked trucks with the company name and number",
  "No payment until the job is complete",
  "No high-pressure sales. Say no to door-knockers",
];

export function ChoosingChecklist({ id }: { id?: string }) {
  return (
    <div id={id} className="flex flex-col gap-3 rounded-[18px] border border-line bg-white px-6 py-6">
      <h3 className="text-xl font-extrabold">How to choose a roofer: our checklist</h3>
      <ul className="flex flex-col gap-2.5">
        {roofingChecklist.map((c) => (
          <li key={c} className="flex gap-2.5 text-base"><span aria-hidden="true" className="font-bold text-success">✓</span>{c}</li>
        ))}
      </ul>
    </div>
  );
}

export function Timeline() {
  const rows = [
    { y: String(business.foundedYear), t: "J-Conn Roofing & Repair Service is founded in Austin.", dot: "bg-chartreuse-400 border-navy-900" },
    { y: "[Year]", t: "[Milestone to be supplied by J-Conn, e.g. the move to Elm Forest Road]", dot: "bg-cream border-navy-900", muted: true },
    { y: "Today", t: "Re-roof crews plus a crew dedicated to repairs, serving Greater Austin.", dot: "bg-navy-900 border-navy-900" },
  ];
  return (
    <ol className="mt-2 flex flex-col border-l-2 border-stone">
      {rows.map((r, i) => (
        <li key={r.y} className={`relative flex gap-5 pl-6 ${i < rows.length - 1 ? "pb-6" : ""}`}>
          <span aria-hidden="true" className={`absolute top-1.5 -left-2 size-3.5 rounded-full border-2 ${r.dot}`} />
          <span className="w-20 shrink-0 font-numeral text-[28px] font-bold leading-none">{r.y}</span>
          <span className={`text-[17px] ${r.muted ? "text-slate-600" : ""}`}>{r.t}</span>
        </li>
      ))}
    </ol>
  );
}

export function AboutBlock() {
  return (
    <section id="about" aria-labelledby="about-title" className="container-site grid gap-14 py-16 md:py-28 lg:grid-cols-2">
      <div className="flex flex-col gap-5">
        <p className="eyebrow">About J-Conn</p>
        <h2 id="about-title" className="h2">A family business on Elm Forest Road</h2>
        <p className="text-lg leading-relaxed md:text-xl">
          J-Conn has been roofing Austin since {business.foundedYear}, run by the same family from a real shop, warehouse and showroom in South Austin. You can sit down with someone, look at samples and talk through your options before you decide.
        </p>
        <Timeline />
      </div>
      <div className="flex flex-col gap-5">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-photo">
          <SiteImage image={images.about} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
        </div>
        <ChoosingChecklist />
      </div>
    </section>
  );
}
