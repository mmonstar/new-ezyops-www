import type { MetadataRoute } from 'next';
import { EZYOPS_URL } from '@/lib/ezyops';

/** www.ezyops.co.kr only: brand.ezyops.co.kr is rewritten to /brand/robots.txt. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: `${EZYOPS_URL}/sitemap.xml`,
  };
}
