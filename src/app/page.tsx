import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { TrustBand } from "@/components/home/TrustBand";
import { ServiceExplorer } from "@/components/home/ServiceExplorer";
import { ProblemFinder } from "@/components/home/ProblemFinder";
import { ProjectGrid } from "@/components/home/ProjectGrid";
import { BeforeAfter } from "@/components/home/BeforeAfter";
import { Process } from "@/components/home/Process";
import { AboutBlock } from "@/components/home/AboutBlock";
import { AreaFinder } from "@/components/home/AreaFinder";
import { FaqList } from "@/components/home/FaqList";
import { FinalCta } from "@/components/home/FinalCta";
import { SectionHeading } from "@/components/home/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { SiteImage } from "@/components/ui/SiteImage";
import { getProvider } from "@/lib/data/provider";
import { business, projectCategories } from "@/content/site";
import { images } from "@/content/images";

export default async function HomePage() {
  const data = getProvider();
  const [services, problems, projects, areas, faqs] = await Promise.all([
    data.getServices(), data.getProblems(), data.getProjects(), data.getServiceAreas(), data.getFaqs(),
  ]);

  return (
    <>
      <Hero />
      <TrustBand />

      <section aria-labelledby="services-title" className="container-site flex flex-col gap-12 py-16 md:py-28">
        <SectionHeading id="services-title" eyebrow="Roofing services" title="From one missing shingle to a whole new roof">
          <Link href="/services" className="link-arrow">All roofing services →</Link>
        </SectionHeading>
        <Reveal><ServiceExplorer services={services} /></Reveal>
      </section>

      <section aria-label="Roof problem finder" className="bg-sand">
        <div className="container-site py-16 md:py-24"><ProblemFinder problems={problems} /></div>
      </section>

      <section aria-labelledby="projects-title" className="container-site flex flex-col gap-9 pt-16 pb-12 md:pt-28 md:pb-16">
        <SectionHeading id="projects-title" eyebrow="Featured projects" title="Roofs we've worked on around Austin"
          intro="Projects shown are labelled samples until J-Conn supplies real project details." />
        <ProjectGrid projects={projects} categories={projectCategories} headingId="projects-title" />
        <Link href="/projects" className="link-arrow self-start">See all projects →</Link>
      </section>

      <section aria-labelledby="ba-title" className="container-site grid items-center gap-10 pb-16 md:pb-28 lg:grid-cols-[1fr_2fr] lg:gap-12">
        <div className="flex flex-col gap-3.5">
          <p className="eyebrow">Before &amp; after · sample</p>
          <h2 id="ba-title" className="h2 md:text-[40px]">See the difference a re-roof makes</h2>
          <p className="text-lg text-slate-600">Drag the handle, use the slider, or tab to the slider and use your arrow keys.</p>
        </div>
        <BeforeAfter before={images.before} after={images.after} />
      </section>

      <Process />
      <AboutBlock />

      <section id="areas" aria-labelledby="areas-title" className="bg-sand">
        <div className="container-site grid gap-12 py-16 md:py-[104px] lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <p className="eyebrow">Service areas</p>
            <h2 id="areas-title" className="h2 md:text-[40px]">Do we cover your area?</h2>
            <AreaFinder areas={areas} phone={business.phone} />
          </div>
          <div className="relative min-h-[320px] overflow-hidden rounded-[20px] bg-mist lg:min-h-[420px]">
            <SiteImage image={images.areaMap} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            <div className="absolute bottom-5 left-5 rounded-[14px] bg-white px-4.5 py-3.5 text-[15px] leading-snug shadow-md">
              <strong>Shop &amp; showroom</strong><br />{business.address.street}, {business.address.city}, TX {business.address.postalCode}<br />
              <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${business.address.street}, Austin, TX ${business.address.postalCode}`)}`} className="link-arrow text-sm" rel="noopener" target="_blank">Get directions →</a>
            </div>
          </div>
        </div>
      </section>

      <section id="financing" aria-labelledby="financing-title" className="container-site grid gap-6 py-16 md:py-[104px] lg:grid-cols-[1.2fr_1fr_1fr] lg:items-start lg:gap-8">
        <div className="flex flex-col gap-4">
          <p className="eyebrow">Financing &amp; payment</p>
          <h2 id="financing-title" className="h2 md:text-[40px]">A new roof shouldn&apos;t have to wait</h2>
          <p className="text-lg leading-relaxed md:text-[19px]">Financing is available. Your estimator will go over the options with you during your free estimate, so you can compare them alongside the written proposal.</p>
          <Link href="/financing" className="btn-navy self-start">Ask about financing</Link>
        </div>
        <>
          <div className="flex flex-col gap-2 rounded-[18px] border border-line bg-white p-6">
            <h3 className="text-[19px] font-extrabold">Senior citizens&apos; discount</h3>
            <p className="text-base text-slate-600">Ask for details when you call or request your estimate.</p>
          </div>
          <div className="flex flex-col gap-2 rounded-[18px] border border-line bg-white p-6">
            <h3 className="text-[19px] font-extrabold">Insurance claims welcome</h3>
            <p className="text-base text-slate-600">We&apos;ll document storm damage so you can share it with your insurer.</p>
            <p className="mt-auto pt-2 text-[15px]">{business.paymentMethods.join(" · ")}</p>
          </div>
        </>
      </section>

      <section aria-labelledby="faq-title" className="border-t border-line bg-white">
        <div className="container-site grid gap-12 py-16 md:py-[104px] lg:grid-cols-[1fr_2fr]">
          <div className="flex flex-col gap-3.5">
            <p className="eyebrow">Questions</p>
            <h2 id="faq-title" className="h2 md:text-[40px]">Straight answers</h2>
            <p className="text-lg text-slate-600">Still unsure? Call <a href={business.phoneHref} className="font-bold text-navy-900">{business.phone}</a>, {business.hours.label}</p>
          </div>
          <FaqList faqs={faqs} />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
