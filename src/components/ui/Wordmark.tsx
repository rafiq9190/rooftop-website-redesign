import Link from "next/link";

/** Neutral text lockup for the demo, not J-Conn's registered logo (decision D3 pending). */
export function Wordmark({ dark = false, compact = false }: { dark?: boolean; compact?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3 no-underline" aria-label="J-Conn Roofing & Repair, home">
      <span className={`font-numeral text-[30px] font-extrabold italic leading-none md:text-[36px] ${dark ? "text-white" : "text-navy-900"}`}>J-CONN</span>
      {!compact && (
        <>
          <span aria-hidden="true" className={`h-7 w-px ${dark ? "bg-navy-line" : "bg-stone"}`} />
          <span className={`font-display text-[11px] font-semibold leading-tight md:text-[13px] ${dark ? "text-mist" : "text-slate-600"}`}>Roofing &amp; Repair<br />Since 1979</span>
        </>
      )}
    </Link>
  );
}
