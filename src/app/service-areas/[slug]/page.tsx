import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { FinalCta } from "@/components/home/FinalCta";
import { getProvider } from "@/lib/data/provider";
import { business } from "@/content/site";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getProvider().getServiceAreas()).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const a = await getProvider().getServiceArea((await params).slug);
  if (!a) return {};
  return { title: `Roofing in ${a.name}, TX`, description: `Roof repair, storm damage and roof replacement in ${a.name}, TX from J-Conn Roofing, a family-owned Austin roofer since 1979.`, alternates: { canonical: `/service-areas/${a.slug}` } };
}

export default async function AreaPage({ params }: Params) {
  const data = getProvider();
  const a = await data.getServiceArea((await params).slug);
  if (!a) notFound();
  const services = await data.getServices();
  return (
    <>
      <PageHero eyebrow="Service area" title={`Roofing in ${a.name}, TX`} intro={`J-Conn serves ${a.name} from our shop and showroom in South Austin, with the same family-run crews we've had since 1979.`} crumbs={[{ href: "/service-areas", label: "Service areas" }, { href: `/service-areas/${a.slug}`, label: a.name }]} />
      <section className="container-site grid gap-12 py-14 md:py-20 lg:grid-cols-[1.4fr_1fr]">
        <div className="flex flex-col gap-5">
          <h2 className="h2 md:text-[36px]">Services in {a.name}</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {services.map((s) => (
              <li key={s.slug}><Link href={`/services/${s.slug}`} className="flex min-h-14 items-center justify-between rounded-[14px] border border-line bg-white px-5 font-display font-bold no-underline hover:border-navy-900">{s.title}<span aria-hidden="true">→</span></Link></li>
            ))}
          </ul>
          <p className="text-sm text-slate-600">Local page content (neighbourhoods, typical roof types, local projects) to be added from J-Conn&apos;s project records.</p>
        </div>
        <div className="on-dark flex flex-col gap-3 self-start rounded-[20px] bg-navy-900 p-7 text-white">
          <h2 className="text-2xl font-extrabold">Free estimate in {a.name}</h2>
          <Link href="/estimate" className="btn-primary min-h-[54px]">Request a Free Estimate</Link>
          <a href={business.phoneHref} className="btn-outline-light min-h-[52px]">Call {business.phone}</a>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
