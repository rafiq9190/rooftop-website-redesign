export function SectionHeading({ id, eyebrow, title, intro, children }: { id: string; eyebrow: string; title: string; intro?: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-5">
      <div className="flex max-w-[640px] flex-col gap-3">
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={id} className="h2">{title}</h2>
        {intro && <p className="text-base text-slate-600">{intro}</p>}
      </div>
      {children}
    </div>
  );
}
