import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { site } from "../data/site";

const escape = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

export const GET: APIRoute = async ({ site: astroSite }) => {
  const base = astroSite ?? new URL(site.url);
  const articles = (await getCollection("mirror")).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime()
  );

  const items = articles
    .map(
      (article) => `    <item>
      <title>${escape(article.data.title)}</title>
      <link>${new URL(`/mirror/${article.id}/`, base).href}</link>
      <guid isPermaLink="true">${new URL(`/mirror/${article.id}/`, base).href}</guid>
      <description>${escape(article.data.dek)}</description>
      <category>${escape(article.data.category)}</category>
      <dc:creator>${escape(article.data.author)}</dc:creator>
      <pubDate>${article.data.date.toUTCString()}</pubDate>
    </item>`
    )
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(site.name)} — The Panso Mirror</title>
    <link>${new URL("/mirror/", base).href}</link>
    <description>${escape(site.description)}</description>
    <language>en-ng</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${new URL("/rss.xml", base).href}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(body, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
};
