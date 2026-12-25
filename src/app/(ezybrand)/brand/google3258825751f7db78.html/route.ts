export const dynamic = 'force-static';

/** Google Search Console ownership file. Removing it drops the verification. */
export function GET() {
  return new Response('google-site-verification: google3258825751f7db78.html', {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}
