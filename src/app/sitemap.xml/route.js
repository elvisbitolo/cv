import { servicePages } from "@/lib/service-pages";
import { projectCaseStudies } from "@/lib/project-case-studies";
import { SITE_URL } from "@/lib/site-url";

export const dynamic = "force-static";

function escapeXml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function GET() {
  const staticPaths = [
    "",
    "/services",
    "/pricing",
    "/hire-me",
    "/projects",
    "/mpesa-in-48-hours",
    "/projects/christas-speakeasy",
    ...projectCaseStudies.map((project) => `/projects/${project.slug}`),
    ...servicePages.map((page) => `/services/${page.slug}`)
  ];

  const uniquePaths = [...new Set(staticPaths)];
  const urls = uniquePaths
    .map((path) => `  <url><loc>${escapeXml(`${SITE_URL}${path}`)}</loc></url>`)
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400"
    }
  });
}
