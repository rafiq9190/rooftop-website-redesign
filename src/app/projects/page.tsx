import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ProjectGrid } from "@/components/home/ProjectGrid";
import { BeforeAfter } from "@/components/home/BeforeAfter";
import { FinalCta } from "@/components/home/FinalCta";
import { getProvider } from "@/lib/data/provider";
import { projectCategories } from "@/content/site";
import { images } from "@/content/images";

export const metadata: Metadata = { title: "Roofing Projects Around Austin", description: "Re-roofs, leak repairs, storm damage and commercial roofing projects around Greater Austin." };

export default async function ProjectsPage() {
  const projects = await getProvider().getProjects();
  return (
    <>
      <PageHero eyebrow="Projects" title="Roofs we've worked on around Austin" intro="Filter by type of work. Every project shown here is a labelled sample until J-Conn supplies real project details and photos." crumbs={[{ href: "/projects", label: "Projects" }]} />
      <section aria-label="Project gallery" className="container-site py-14 md:py-20"><ProjectGrid projects={projects} categories={projectCategories} /></section>
      <section aria-labelledby="ba" className="container-site grid items-center gap-10 pb-20 lg:grid-cols-[1fr_2fr]">
        <div className="flex flex-col gap-3"><p className="eyebrow">Before &amp; after · sample</p><h2 id="ba" className="h2 md:text-[40px]">See the difference</h2></div>
        <BeforeAfter before={images.before} after={images.after} />
      </section>
      <FinalCta />
    </>
  );
}
