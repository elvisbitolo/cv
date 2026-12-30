import { servicePages } from "@/lib/service-pages";
import { projectCaseStudies } from "@/lib/project-case-studies";
import { SITE_URL } from "@/lib/site-url";
import { getServerPublishedPosts } from "@/lib/blog-data";

export const revalidate = 3600;

function escapeXml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export async function GET() {
  const staticPaths = [
    "",
    "/blog",
    "/services",
    "/pricing",
    "/hire-me",
    "/projects",
    "/mpesa-in-48-hours",
    "/projects/christas-speakeasy",
    ...projectCaseStudies.map((project) => `/projects/${project.slug}`),
    ...servicePages.map((page) => `/services/${page.slug}`)
  ];
  const posts = await getServerPublishedPosts();
  const articleUrls = posts.filter((post) => post.slug).map((post) => ({
    loc: `${SITE_URL}/blog/${encodeURIComponent(post.slug)}`,
    lastmod: post.updatedAt || post.publishedAt || post.createdAt
  }));
  const staticUrls = [...new Set(staticPaths)].map((path) => ({ loc: `${SITE_URL}${path}` }));
  const urls = [...staticUrls, ...articleUrls].map(({ loc, lastmod }) =>
    `  <url><loc>${escapeXml(loc)}</loc>${lastmod ? `<lastmod>${escapeXml(new Date(lastmod).toISOString())}</lastmod>` : ""}</url>`
  ).join("\n");

  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400"
    }
  });
}
