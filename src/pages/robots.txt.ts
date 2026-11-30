import type { APIRoute } from "astro";

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL("https://pansoportal.cculture.net");
  const body = `# The Panso Portal — robots.txt
User-agent: *
Allow: /

Sitemap: ${new URL("/sitemap.xml", base).href}
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
