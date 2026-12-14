import Link from "next/link";
import { business } from "@/content/site";

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="on-dark bg-navy-900 text-white">
      <div className="container-site flex flex-col gap-8 py-16 md:py-24 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex max-w-[760px] flex-col gap-3.5">
          <h2 id="cta-title" className="text-[32px] font-extrabold leading-[1.08] tracking-[-0.02em] md:text-[48px]">
            Roof trouble? Talk to a local family that&apos;s done this since{" "}
            <span className="font-numeral text-[1.15em] font-bold tracking-normal text-chartreuse-400">{business.foundedYear}.</span>
          </h2>
          <p className="text-lg text-mist md:text-[19px]">Free, no-obligation estimate. Request online any time, or call during business hours.</p>
        </div>
        <div className="flex flex-col gap-3 lg:w-[320px]">
          <Link href="/estimate" className="btn-primary min-h-[60px] text-lg">Request a Free Estimate</Link>
          <a href={business.phoneHref} className="btn-outline-light min-h-[58px] text-lg">Call {business.phone}</a>
        </div>
      </div>
    </section>
  );
}
