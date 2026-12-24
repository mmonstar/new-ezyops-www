import Script from 'next/script';
import { GOOGLE_TAG_ID } from '@/lib/analytics';

// Production deployments only, so local and preview visits stay out of the
// GA4 and Google Ads numbers.
export default function GoogleTag() {
  if (process.env.VERCEL_ENV !== 'production') return null;

  return (
    <>
      <Script id="google-tag-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GOOGLE_TAG_ID}');`}
      </Script>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_TAG_ID}`}
        strategy="afterInteractive"
      />
    </>
  );
}
