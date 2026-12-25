import Script from 'next/script';
import { GOOGLE_TAG_ID } from '@/lib/analytics';

// Production deployments only, so local and preview visits stay out of the
// GA4 and Google Ads numbers.
//
// ids: every destination that receives the page's data. The first one loads the tag.
export default function GoogleTag({ ids = [GOOGLE_TAG_ID] }: { ids?: string[] }) {
  if (process.env.VERCEL_ENV !== 'production') return null;

  return (
    <>
      <Script id="google-tag-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
${ids.map((id) => `gtag('config', '${id}');`).join('\n')}`}
      </Script>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${ids[0]}`}
        strategy="afterInteractive"
      />
    </>
  );
}
