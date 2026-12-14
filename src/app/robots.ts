import type { MetadataRoute } from "next";

// Concept demo: block indexing so it never competes with J-Conn's real website.
// For a production launch (if J-Conn adopts the redesign), allow crawling and add the sitemap.
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", disallow: "/" }] };
}
