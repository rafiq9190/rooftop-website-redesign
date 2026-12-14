import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { SiteImage } from "@/components/ui/SiteImage";
import { FinalCta } from "@/components/home/FinalCta";
import { getProvider } from "@/lib/data/provider";

export const metadata: Metadata = { title: "Roofing Services in Austin", description: "Roof replacement, leak repair, storm and hail damage, flat roofing, chimney and skylight leaks, and maintenance across Greater Austin." };

export default async function ServicesPage() {
  const services = await getProvider().getServices();
  return (
    <>
      <PageHero eyebrow="Roofing services" title="Every kind of roof, every kind of leak" intro="Residential, apartment and commercial roofing across Greater Austin, from a family business that's been doing it since 1979." crumbs={[{ href: "/services", label: "Services" }]} />
      <section className="container-site py-14 md:py-20">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-line bg-white no-underline hover:shadow-md">
                <div className="relative aspect-[16/10] bg-photo"><SiteImage image={s.image} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" /></div>
                <div className="flex flex-1 flex-col gap-2 p-6">
                  <h2 className="text-[22px] font-extrabold">{s.title}</h2>
                  <p className="text-base text-slate-600">{s.summary}</p>
                  <span className="link-arrow mt-auto pt-2 group-hover:no-underline">Learn more →</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <FinalCta />
    </>
  );
}
