import { EZYBRAND_URL } from '@/lib/ezybrand';

export const dynamic = 'force-static';

/** 다음 웹마스터도구 확인용 공개 글자(비밀번호 아님). 지우면 인증이 풀릴 수 있다. */
const DAUM_VERIFICATION =
  '#DaumWebMasterTool:fb080baefc1d05f0f75c317c17363c3c6f99f60e685f7707957814a9264ed7ec:tFsbpNcZkEJRqRenoF3lVg==';

/** Served at brand.ezyops.co.kr/robots.txt through the rewrite in next.config.ts. */
export function GET() {
  return new Response(
    `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${EZYBRAND_URL}/sitemap.xml\n${DAUM_VERIFICATION}\n`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }
  );
}
