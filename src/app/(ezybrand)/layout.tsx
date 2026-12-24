import type { Metadata } from 'next';
import { Blinker } from 'next/font/google';
import './ezybrand.css';
import GoogleTag from '@/components/analytics/GoogleTag';
import { EZYBRAND_GA4_ID } from '@/lib/analytics';
import { EZYBRAND_URL } from '@/lib/ezybrand';

const blinker = Blinker({
  weight: '600',
  subsets: ['latin'],
  variable: '--font-blinker',
});

const title = '이지브랜드 - 홈페이지 구축 및 sns영상 제작';
const description =
  "홈페이지 구축으로 기업의 신뢰도 쌓고, SNS 콘텐츠로 기업을 알려보세요! 기업을 '신뢰받게' 하고, '보이게' 만드는 홈페이지와 SNS 콘텐츠. 홈페이지 구축, SNS 콘텐츠 제작, 영상(쇼츠,릴스) 제작";

export const metadata: Metadata = {
  metadataBase: new URL(EZYBRAND_URL),
  title,
  description,
  openGraph: {
    title,
    description,
    images: ['/images/ezybrand/og.png'],
    type: 'website',
    locale: 'ko_KR',
    siteName: '이지브랜드',
  },
  icons: { icon: '/images/ezybrand/favicon.png' },
  verification: {
    google: 'IOUJRqnkpVarbuQxaurIw6aXobRIfIaIEpLxO_JiHTg',
    other: {
      'naver-site-verification': '493807569d5291f3a0c96f1e91adc161d0d06d1e',
    },
  },
};

export default function EzybrandLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className={blinker.variable}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
        />
      </head>
      <body>
        {children}
        <GoogleTag extraIds={[EZYBRAND_GA4_ID]} />
      </body>
    </html>
  );
}
