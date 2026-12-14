import type { Metadata } from "next";
import { EstimateWizard } from "@/components/estimate/EstimateWizard";
import { business, serviceAreas } from "@/content/site";

export const metadata: Metadata = { title: "Request a Free Estimate", description: "Request a free, no-obligation roofing estimate from J-Conn Roofing in about six short steps." };

export default async function EstimatePage({ searchParams }: { searchParams: Promise<{ problem?: string }> }) {
  const { problem } = await searchParams;
  return (
    <div className="container-site py-10 md:py-14">
      <p className="mb-8 rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-slate-600">
        <strong className="text-navy-900">Concept demo:</strong> requests go to an isolated demo backend and are not sent to J-Conn.
      </p>
      <EstimateWizard initialProblem={problem} serviceAreaNames={serviceAreas.map((a) => a.name)} phone={business.phone} phoneHref={business.phoneHref} />
    </div>
  );
}
