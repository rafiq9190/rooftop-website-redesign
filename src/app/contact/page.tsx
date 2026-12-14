import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { business } from "@/content/site";

export const metadata: Metadata = { title: "Contact J-Conn Roofing", description: "Call 512-479-0510, visit 7302 Elm Forest Road in Austin, or request a free estimate online." };

export default function ContactPage() {
  const a = business.address;
  return (
    <>
      <PageHero eyebrow="Contact" title="Talk to a real person in Austin" crumbs={[{ href: "/contact", label: "Contact" }]} />
      <section className="container-site grid gap-6 py-14 md:grid-cols-3 md:py-20">
        <div className="flex flex-col gap-2 rounded-[18px] border border-line bg-white p-6"><h2 className="text-xl font-extrabold">Call</h2><a href={business.phoneHref} className="text-2xl font-bold">{business.phone}</a><p className="text-slate-600">{business.hours.label}</p></div>
        <div className="flex flex-col gap-2 rounded-[18px] border border-line bg-white p-6"><h2 className="text-xl font-extrabold">Visit</h2><address className="not-italic">{a.street}<br />{a.city}, {a.region} {a.postalCode}</address><p className="text-slate-600">Showroom with samples and literature</p></div>
        <div className="on-dark flex flex-col gap-3 rounded-[18px] bg-navy-900 p-6 text-white"><h2 className="text-xl font-extrabold">Request online</h2><p className="text-mist">Six short steps, photos welcome.</p><Link href="/estimate" className="btn-primary">Free Estimate</Link></div>
        <p className="text-slate-600 md:col-span-3">Email: <a href={`mailto:${business.email}`}>{business.email}</a></p>
      </section>
    </>
  );
}
