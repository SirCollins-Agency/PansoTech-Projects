import type { APIRoute } from "astro";

const paths = [
  "/",
  "/about",
  "/constitution",
  "/platforms",
  "/platforms/representation",
  "/platforms/resources",
  "/platforms/orientation",
  "/platforms/health",
  "/platforms/education",
  "/platforms/culture",
  "/platforms/science-technology",
  "/mirror",
  "/mirror/a-people-held-in-a-mirror",
  "/mirror/why-a-community-needs-a-standard",
  "/mirror/the-two-week-promise",
  "/mirror/systems-built-to-standard",
  "/mirror/the-first-welcome-home",
  "/mirror/what-the-diaspora-carries",
  "/mirror/learning-as-inheritance",
  "/lifecycle",
  "/standards",
  "/join",
];

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL("https://pansoportal.cculture.net");
  const lastmod = new Date().toISOString().split("T")[0];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths
  .map(
    (path) => `  <url>
    <loc>${new URL(path, base).href}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${path === "/" || path === "/lifecycle" ? "weekly" : "monthly"}</changefreq>
    <priority>${path === "/" ? "1.0" : "0.7"}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;
  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
