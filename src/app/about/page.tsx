import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ChoosingChecklist, Timeline } from "@/components/home/AboutBlock";
import { SiteImage } from "@/components/ui/SiteImage";
import { FinalCta } from "@/components/home/FinalCta";
import { business, verifiedCredentials, yearsInBusiness } from "@/content/site";
import { images } from "@/content/images";

export const metadata: Metadata = { title: "About J-Conn: Family-Owned Since 1979", description: "A family-owned Austin roofing company with a real shop, warehouse and showroom on Elm Forest Road since 1979." };

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About J-Conn" title={`${yearsInBusiness()} years of Austin roofs, one family`} intro="A local, family-owned roofing company with a real shop, warehouse and showroom you can visit." crumbs={[{ href: "/about", label: "About" }]} />
      <section className="container-site grid gap-14 py-14 md:py-20 lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          <p className="text-lg leading-relaxed md:text-xl">J-Conn Roofing &amp; Repair Service has served Austin since {business.foundedYear}. The business is family-owned and operated, and it has kept a shop and warehouse in Austin for decades, with a showroom of samples and product literature.</p>
          <p className="text-lg leading-relaxed">Our crews are clean-cut, experienced and insured. Alongside re-roof crews, we keep a crew dedicated to repairs only, because a leak shouldn&apos;t wait behind a full replacement.</p>
          <h2 className="mt-4 text-2xl font-extrabold">Our story so far</h2>
          <Timeline />
          <h2 className="mt-4 text-2xl font-extrabold">Credentials</h2>
          <ul className="flex flex-col gap-2">
            {verifiedCredentials.map((c) => (<li key={c.id} className="flex items-center gap-3"><span className="rounded-full bg-success-tint px-2.5 py-1 font-display text-[11px] font-bold text-success">VERIFIED DEC 2026</span><strong>{c.name}</strong> {c.detail}</li>))}
          </ul>
          <p className="text-sm text-slate-600">Other memberships listed on J-Conn&apos;s current site will be added once confirmed.</p>
        </div>
        <div className="flex flex-col gap-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-photo"><SiteImage image={images.about} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" /></div>
          <ChoosingChecklist id="choosing-a-roofer" />
          <div className="rounded-[18px] bg-sand p-6">
            <h2 className="mb-2 text-xl font-extrabold">Visit the showroom</h2>
            <p>{business.address.street}, {business.address.city}, TX {business.address.postalCode}<br />{business.hours.label}</p>
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
