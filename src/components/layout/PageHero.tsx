import Link from "next/link";

export function PageHero({ eyebrow, title, intro, crumbs }: { eyebrow: string; title: string; intro?: string; crumbs: { href: string; label: string }[] }) {
  return (
    <section className="on-dark bg-navy-900 text-white">
      <div className="container-site flex flex-col gap-4 py-12 md:py-16">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap gap-2 text-[15px] text-mist">
            {[{ href: "/", label: "Home" }, ...crumbs].map((c, i, arr) => (
              <li key={c.href} className="flex gap-2">
                {i < arr.length - 1 ? <Link href={c.href} className="text-mist">{c.label}</Link> : <span aria-current="page">{c.label}</span>}
                {i < arr.length - 1 && <span aria-hidden="true">/</span>}
              </li>
            ))}
          </ol>
        </nav>
        <p className="font-display text-sm font-bold tracking-[0.08em] text-chartreuse-400 uppercase">{eyebrow}</p>
        <h1 className="max-w-[880px] text-[34px] font-extrabold leading-[1.08] tracking-[-0.02em] md:text-[52px]">{title}</h1>
        {intro && <p className="max-w-[680px] text-lg text-mist md:text-xl">{intro}</p>}
      </div>
    </section>
  );
}
