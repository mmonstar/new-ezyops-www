import type { MetadataRoute } from 'next';
import { EZYOPS_PATHS, EZYOPS_URL } from '@/lib/ezyops';

/** www.ezyops.co.kr only: brand.ezyops.co.kr is rewritten to /brand/sitemap.xml. */
export default function sitemap(): MetadataRoute.Sitemap {
  return EZYOPS_PATHS.map((path) => ({ url: `${EZYOPS_URL}${path}` }));
}
