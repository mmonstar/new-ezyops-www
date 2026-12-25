export const dynamic = 'force-static';

/** IndexNow ownership key (public by design): lets us tell Naver and Bing about changes. */
export function GET() {
  return new Response('fdd9f9023a2d5aa6869795b798db893f', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
