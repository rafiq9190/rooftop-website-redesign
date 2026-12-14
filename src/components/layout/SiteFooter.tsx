import Link from "next/link";
import { Wordmark } from "@/components/ui/Wordmark";
import { business, serviceAreas, services } from "@/content/site";

export function SiteFooter() {
  const a = business.address;
  return (
    <footer className="on-dark bg-navy-950 pb-24 text-base text-mist md:pb-0">
      <div className="container-site flex flex-col gap-12 pt-16 pb-8 md:pt-[72px]">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.1fr_1.1fr]">
          <div className="flex flex-col gap-3">
            <Wordmark dark compact />
            <address className="not-italic">{business.legalName}<br />{a.street}, {a.city}, {a.region} {a.postalCode}</address>
            <a href={business.phoneHref} className="font-bold text-white">{business.phone}</a>
            <a href={`mailto:${business.email}`} className="text-white">{business.email}</a>
            <span>{business.hours.label}</span>
          </div>
          <FooterCol title="Company" links={[["/about", "About & history"], ["/projects", "Projects"], ["/financing", "Financing"], ["/about#choosing-a-roofer", "Choosing a roofer"], ["/contact", "Contact"]]} />
          <FooterCol title="Services" links={services.slice(0, 6).map((s) => [`/services/${s.slug}`, s.shortTitle] as [string, string])} />
          <FooterCol title="Service areas" links={[...serviceAreas.slice(0, 5).map((s) => [`/service-areas/${s.slug}`, s.name] as [string, string]), ["/service-areas", "All areas →"]]} />
        </div>
        <div className="flex flex-col justify-between gap-4 border-t border-navy-700 pt-6 text-sm leading-relaxed text-mist-dim lg:flex-row">
          <p className="max-w-3xl">
            <strong className="text-mist">Independent redesign concept</strong> by Rivora Solutions. Not affiliated with, endorsed by or commissioned by {business.legalName} Demo forms are not sent to J-Conn. Images are representative illustrations.
          </p>
          <ul className="flex gap-5">
            <li><Link href="/privacy" className="text-mist">Privacy</Link></li>
            <li><Link href="/accessibility" className="text-mist">Accessibility</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div className="flex flex-col gap-2">
      <h2 className="font-display text-sm font-bold uppercase tracking-[0.06em] text-chartreuse-400">{title}</h2>
      <ul className="flex flex-col gap-2">
        {links.map(([href, label]) => (<li key={href}><Link href={href} className="text-mist no-underline hover:underline">{label}</Link></li>))}
      </ul>
    </div>
  );
}
