import Link from "next/link";
import { SiteImage } from "@/components/ui/SiteImage";
import { CheckIcon } from "@/components/ui/icons";
import { images } from "@/content/images";
import { business, verifiedCredentials, yearsInBusiness } from "@/content/site";

export function Hero() {
  const years = yearsInBusiness();
  const proof = [...verifiedCredentials.map((c) => `${c.name} ${c.detail}`), "Insurance claims welcome"];
  return (
    <section aria-labelledby="hero-title" className="grid lg:min-h-[680px] lg:grid-cols-2">
      <div className="on-dark order-2 flex justify-end bg-navy-900 text-white lg:order-1">
        <div className="flex w-full max-w-[640px] flex-col gap-6 px-5 pt-12 pb-10 md:px-12 md:pt-20 lg:pt-[88px] lg:pb-12 lg:pr-14">
          <p className="font-display text-xs font-bold tracking-[0.08em] text-chartreuse-400 md:text-sm">FAMILY-OWNED · AUSTIN, TEXAS</p>
          <h1 id="hero-title" className="text-[38px] font-extrabold leading-[1.06] tracking-[-0.025em] md:text-[56px] xl:text-[66px] xl:leading-[1.03]">
            <span className="mask-line"><span>Protecting Austin</span></span>
            <span className="mask-line"><span>homes since{" "}<span className="font-numeral text-[1.2em] font-bold tracking-normal text-chartreuse-400">{business.foundedYear}.</span></span></span>
          </h1>
          <p className="max-w-[520px] text-lg leading-relaxed text-mist md:text-[21px]">
            Roof leaks, storm damage and full re-roofs, handled by a local family crew you can actually visit. Free, no-obligation estimates.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/estimate" className="btn-primary min-h-14 px-7 text-[17px]">Request a Free Estimate</Link>
            <Link href="/projects" className="btn-outline-light min-h-14 px-7 text-[17px]">Explore Our Work</Link>
          </div>
          <ul className="mt-auto flex flex-wrap gap-x-6 gap-y-2.5 border-t border-navy-line pt-5 text-base text-mist">
            {proof.map((p) => (<li key={p} className="flex items-center gap-2"><CheckIcon className="text-chartreuse-400" />{p}</li>))}
          </ul>
        </div>
      </div>
      <div className="relative order-1 min-h-[240px] overflow-hidden bg-photo sm:min-h-[360px] lg:order-2 lg:min-h-0">
        <SiteImage image={images.hero} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="hero-drift object-cover" />
        <div className="absolute bottom-4 left-4 flex flex-col gap-1 rounded-[14px] bg-chartreuse-400 px-4 py-3 text-navy-900 shadow-md md:bottom-9 md:left-8 md:px-5 md:py-4">
          <span className="font-numeral text-[26px] font-bold leading-none md:text-[34px]">{years} years</span>
          <span className="font-display text-xs font-bold md:text-sm">family-owned · {business.address.street.replace("Road", "Rd")}, Austin</span>
        </div>
      </div>
    </section>
  );
}
