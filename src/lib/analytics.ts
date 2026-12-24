// The Google tag forwards data to both GA4 (G-SN5NY7K87N) and the 엠몬스타
// Google Ads account (AW-10946956392). Both destinations are linked inside the
// tag itself, so do not add a second gtag config or a separate GTM snippet:
// every visit would be counted twice.
export const GOOGLE_TAG_ID = 'G-SN5NY7K87N';

// GA4 property 이지브랜드 has used since its Framer days.
export const EZYBRAND_GA4_ID = 'G-QCNH16VLC7';

// "문의완료" conversion action in Google Ads.
const ADS_INQUIRY_CONVERSION = 'AW-10946956392/6lghCPn03KgYEOiY9eMo';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** Report a delivered inquiry. Never pass form contents (personal data) here. */
export function trackInquirySubmitted() {
  if (typeof window.gtag !== 'function') return;
  window.gtag('event', 'generate_lead', { send_to: GOOGLE_TAG_ID });
  window.gtag('event', 'conversion', { send_to: ADS_INQUIRY_CONVERSION });
}

/** 이지브랜드: report a delivered inquiry. Never pass form contents here. */
export function trackEzybrandInquirySubmitted() {
  if (typeof window.gtag !== 'function') return;
  window.gtag('event', 'ezybrand_inquiry');
  window.gtag('event', 'conversion', { send_to: ADS_INQUIRY_CONVERSION });
}

/** 이지브랜드: KakaoTalk channel click. GA4 only, not an Ads conversion. */
export function trackEzybrandKakaoClick() {
  if (typeof window.gtag !== 'function') return;
  window.gtag('event', 'ezybrand_kakao_click', {
    send_to: [GOOGLE_TAG_ID, EZYBRAND_GA4_ID],
  });
}
