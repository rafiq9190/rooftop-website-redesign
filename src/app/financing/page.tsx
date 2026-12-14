import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { FaqList } from "@/components/home/FaqList";
import { FinalCta } from "@/components/home/FinalCta";
import { business, faqs } from "@/content/site";

export const metadata: Metadata = { title: "Roof Financing & Payment Options", description: "Financing is available on roofing work from J-Conn. Senior citizens' discount, insurance claims welcome, all major cards accepted." };

export default function FinancingPage() {
  return (
    <>
      <PageHero eyebrow="Financing & payment" title="A new roof shouldn't have to wait" intro="Financing is available. Your estimator will go over the options during your free estimate." crumbs={[{ href: "/financing", label: "Financing" }]} />
      <section className="container-site grid gap-6 py-14 md:grid-cols-3 md:py-20">
        {[
          ["Financing available", "Ask about options during your free estimate. Terms depend on the lender and your application, and J-Conn will explain them in person."],
          ["Senior citizens' discount", "Ask for details when you call or request your estimate."],
          ["Insurance claims welcome", "We document storm damage with photos and notes you can share with your insurer."],
        ].map(([t, d]) => (
          <div key={t} className="flex flex-col gap-2 rounded-[18px] border border-line bg-white p-6"><h2 className="text-xl font-extrabold">{t}</h2><p className="text-slate-600">{d}</p></div>
        ))}
        <p className="md:col-span-3">We accept {business.paymentMethods.join(", ")}. <Link href="/estimate" className="link-arrow">Request a free estimate →</Link></p>
      </section>
      <section className="container-site pb-20"><FaqList faqs={faqs.filter((f) => ["Financing", "Storm damage", "Estimates"].includes(f.topic))} /></section>
      <FinalCta />
    </>
  );
}
