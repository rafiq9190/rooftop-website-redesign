import type { MetadataRoute } from "next";
import { services, serviceAreas } from "@/content/site";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/services", "/projects", "/service-areas", "/about", "/financing", "/contact", "/estimate"];
  return [
    ...pages.map((p) => ({ url: `${SITE_URL}${p}` })),
    ...services.map((s) => ({ url: `${SITE_URL}/services/${s.slug}` })),
    ...serviceAreas.map((a) => ({ url: `${SITE_URL}/service-areas/${a.slug}` })),
  ];
}
