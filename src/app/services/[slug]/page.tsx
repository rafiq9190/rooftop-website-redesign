import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { SiteImage } from "@/components/ui/SiteImage";
import { FinalCta } from "@/components/home/FinalCta";
import { CheckIcon } from "@/components/ui/icons";
import { getProvider } from "@/lib/data/provider";
import { business, problems } from "@/content/site";
import { JsonLd, SITE_URL } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getProvider().getServices()).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const s = await getProvider().getService((await params).slug);
  if (!s) return {};
  return { title: `${s.title} in Austin, TX`, description: s.summary, alternates: { canonical: `/services/${s.slug}` } };
}

export default async function ServicePage({ params }: Params) {
  const data = getProvider();
  const s = await data.getService((await params).slug);
  if (!s) notFound();
  const others = (await data.getServices()).filter((o) => o.slug !== s.slug).slice(0, 3);
  const problem = problems.find((p) => p.serviceSlug === s.slug);
  return (
    <>
      <PageHero eyebrow="Roofing services" title={`${s.title} in Austin`} intro={s.summary} crumbs={[{ href: "/services", label: "Services" }, { href: `/services/${s.slug}`, label: s.title }]} />
      <div className="container-site grid gap-12 py-14 md:py-20 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <article className="flex flex-col gap-6">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-photo"><SiteImage image={s.image} fill priority sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" /></div>
          {s.body.map((p) => <p key={p} className="text-lg leading-relaxed md:text-[19px]">{p}</p>)}
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-[18px] bg-sand p-6">
              <h2 className="mb-3 text-xl font-extrabold">Signs you may need this</h2>
              <ul className="flex flex-col gap-2">{s.signs.map((x) => <li key={x} className="flex gap-2.5"><span aria-hidden="true">•</span>{x}</li>)}</ul>
            </div>
            <div className="rounded-[18px] border border-line bg-white p-6">
              <h2 className="mb-3 text-xl font-extrabold">What&apos;s typically included</h2>
              <ul className="flex flex-col gap-2">{s.includes.map((x) => <li key={x} className="flex gap-2.5"><CheckIcon className="mt-1 shrink-0 text-success" />{x}</li>)}</ul>
            </div>
          </div>
          <p className="text-sm text-slate-600">Scope varies by roof. Your written estimate lists exactly what&apos;s included.</p>
        </article>
        <aside className="flex flex-col gap-5 lg:sticky lg:top-28 lg:self-start">
          <div className="on-dark flex flex-col gap-3 rounded-[20px] bg-navy-900 p-7 text-white">
            <h2 className="text-2xl font-extrabold">Get a free estimate</h2>
            <p className="text-mist">No obligation. Add photos and we&apos;ll come prepared.</p>
            <Link href={`/estimate${problem ? `?problem=${problem.id}` : ""}`} className="btn-primary min-h-[54px]">Request a Free Estimate</Link>
            <a href={business.phoneHref} className="btn-outline-light min-h-[52px]">Call {business.phone}</a>
          </div>
          <div className="rounded-[18px] border border-line bg-white p-6">
            <h2 className="mb-3 text-lg font-extrabold">Other services</h2>
            <ul className="flex flex-col gap-2">{others.map((o) => <li key={o.slug}><Link href={`/services/${o.slug}`} className="link-arrow">{o.title} →</Link></li>)}</ul>
          </div>
        </aside>
      </div>
      <FinalCta />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: s.title, description: s.summary, provider: { "@id": `${SITE_URL}/#business` }, areaServed: "Greater Austin, TX" }} />
    </>
  );
}
