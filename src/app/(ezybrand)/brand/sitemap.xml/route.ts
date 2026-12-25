import { EZYBRAND_URL } from '@/lib/ezybrand';

export const dynamic = 'force-static';

/** The contact page is noindex, so the home page is the only entry. */
export function GET() {
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${EZYBRAND_URL}/</loc></url>\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } }
  );
}
