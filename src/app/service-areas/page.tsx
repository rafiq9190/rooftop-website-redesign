import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { AreaFinder } from "@/components/home/AreaFinder";
import { SiteImage } from "@/components/ui/SiteImage";
import { FinalCta } from "@/components/home/FinalCta";
import { getProvider } from "@/lib/data/provider";
import { business } from "@/content/site";
import { images } from "@/content/images";

export const metadata: Metadata = { title: "Service Areas: Greater Austin", description: "J-Conn Roofing serves Austin, Round Rock, Cedar Park, Pflugerville, Lakeway, Buda, Kyle, Dripping Springs and surrounding areas." };

export default async function AreasPage() {
  const areas = await getProvider().getServiceAreas();
  return (
    <>
      <PageHero eyebrow="Service areas" title="Roofing across Greater Austin" intro="From our shop on Elm Forest Road in South Austin, we serve homes and businesses across the metro." crumbs={[{ href: "/service-areas", label: "Service areas" }]} />
      <section className="container-site grid gap-12 py-14 md:py-20 lg:grid-cols-2">
        <AreaFinder areas={areas} phone={business.phone} />
        <div className="relative min-h-[340px] overflow-hidden rounded-[20px] bg-mist"><SiteImage image={images.areaMap} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" /></div>
      </section>
      <FinalCta />
    </>
  );
}
