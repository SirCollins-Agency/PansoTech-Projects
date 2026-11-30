import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { organs } from "../data/organs";

const staticPaths: { path: string; priority: string; changefreq: string }[] = [
  { path: "/", priority: "1.0", changefreq: "weekly" },
  { path: "/about", priority: "0.8", changefreq: "monthly" },
  { path: "/constitution", priority: "0.8", changefreq: "yearly" },
  { path: "/platforms", priority: "0.9", changefreq: "monthly" },
  { path: "/mirror", priority: "0.9", changefreq: "weekly" },
  { path: "/lifecycle", priority: "0.8", changefreq: "weekly" },
  { path: "/standards", priority: "0.8", changefreq: "yearly" },
  { path: "/join", priority: "0.7", changefreq: "monthly" },
];

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL("https://pansoportal.cculture.net");
  const articles = await getCollection("mirror");
  const today = new Date().toISOString().split("T")[0];

  const urls = [
    ...staticPaths.map((entry) => ({
      loc: new URL(entry.path, base).href,
      lastmod: today,
      changefreq: entry.changefreq,
      priority: entry.priority,
    })),
    ...organs.map((organ) => ({
      loc: new URL(`/platforms/${organ.slug}`, base).href,
      lastmod: today,
      changefreq: "monthly",
      priority: "0.7",
    })),
    ...articles.map((article) => ({
      loc: new URL(`/mirror/${article.id}`, base).href,
      lastmod: article.data.date.toISOString().split("T")[0],
      changefreq: "yearly",
      priority: "0.6",
    })),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (url) => `  <url>
    <loc>${url.loc}</loc>
    <lastmod>${url.lastmod}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;
  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
