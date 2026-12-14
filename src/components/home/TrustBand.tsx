import { business, verifiedCredentials } from "@/content/site";

export function TrustBand() {
  const items = [
    { title: String(business.foundedYear), sub: "Founded in Austin", numeral: true },
    { title: "Family-owned", sub: "Owned and operated" },
    { title: "Free estimates", sub: "With references on request" },
    { title: "Homes & businesses", sub: "Residential, apartments, commercial" },
    { title: "Financing available", sub: "Ask at your estimate" },
  ];
  return (
    <section aria-label="Why homeowners choose J-Conn" className="border-b border-line bg-white">
      <div tabIndex={0} aria-label="Why homeowners choose J-Conn (scrolls sideways on small screens)" role="region" className="container-site flex gap-8 overflow-x-auto py-8 md:flex-wrap md:items-center md:justify-between md:gap-x-10 md:gap-y-6 md:overflow-visible md:py-10">
        {items.map((i) => (
          <div key={i.title} className="flex shrink-0 flex-col">
            <span className={i.numeral ? "font-numeral text-[40px] font-bold leading-none" : "font-display text-xl font-extrabold"}>{i.title}</span>
            <span className="text-[15px] text-slate-600">{i.sub}</span>
          </div>
        ))}
        <div className="flex shrink-0 items-center gap-3 rounded-[14px] border border-line px-4 py-3">
          <span className="rounded-full bg-success-tint px-2.5 py-1 font-display text-[11px] font-bold tracking-[0.04em] text-success">VERIFIED DEC 2026</span>
          <span className="text-[15px] leading-snug">
            {verifiedCredentials.map((c, idx) => (<span key={c.id}>{idx > 0 && <br />}<strong>{c.name}</strong> {c.detail.replace(", A+ rating", " A+")}</span>))}
          </span>
        </div>
      </div>
    </section>
  );
}
