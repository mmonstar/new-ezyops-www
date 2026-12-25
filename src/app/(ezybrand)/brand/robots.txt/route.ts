import { EZYBRAND_URL } from '@/lib/ezybrand';

export const dynamic = 'force-static';

/** Served at brand.ezyops.co.kr/robots.txt through the rewrite in next.config.ts. */
export function GET() {
  return new Response(
    `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${EZYBRAND_URL}/sitemap.xml\n`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }
  );
}
