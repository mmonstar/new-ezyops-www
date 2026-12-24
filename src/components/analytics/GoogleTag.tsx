import Script from 'next/script';
import { GOOGLE_TAG_ID } from '@/lib/analytics';

// Production deployments only, so local and preview visits stay out of the
// GA4 and Google Ads numbers.
//
// extraIds: further GA4 properties that should also receive the page's data.
export default function GoogleTag({ extraIds = [] }: { extraIds?: string[] }) {
  if (process.env.VERCEL_ENV !== 'production') return null;

  return (
    <>
      <Script id="google-tag-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
${[GOOGLE_TAG_ID, ...extraIds].map((id) => `gtag('config', '${id}');`).join('\n')}`}
      </Script>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_TAG_ID}`}
        strategy="afterInteractive"
      />
    </>
  );
}
