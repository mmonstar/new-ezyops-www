import type { Metadata } from 'next';
import { Blinker } from 'next/font/google';
import './ezybrand.css';
import GoogleTag from '@/components/analytics/GoogleTag';
import { EZYBRAND_TAG_IDS } from '@/lib/analytics';
import { EZYBRAND_URL } from '@/lib/ezybrand';

const blinker = Blinker({
  weight: '600',
  subsets: ['latin'],
  variable: '--font-blinker',
});

const title = '이지브랜드 | 기업 홈페이지 제작·SNS 영상 제작';
const description =
  '기업 홈페이지 제작 월 39,900원부터(부가세 별도). 반응형 디자인, SSL, 기본 검색 최적화를 포함하고 SNS 이미지 게시물과 쇼츠·릴스 영상까지 이지브랜드가 한번에 제작해드립니다.';

// Shown in link previews (KakaoTalk etc.), kept to one short line each
const shareTitle = '이지브랜드';
const shareDescription = '기업 홈페이지·SNS 영상 제작';

export const metadata: Metadata = {
  metadataBase: new URL(EZYBRAND_URL),
  title,
  description,
  openGraph: {
    title: shareTitle,
    description: shareDescription,
    images: [
      {
        url: '/images/ezybrand/share-2.jpg',
        width: 1200,
        height: 630,
        alt: '이지브랜드 - 기업 홈페이지',
      },
    ],
    type: 'website',
    locale: 'ko_KR',
    siteName: '이지브랜드',
  },
  icons: { icon: '/images/ezybrand/favicon.png' },
  verification: {
    google: 'IOUJRqnkpVarbuQxaurIw6aXobRIfIaIEpLxO_JiHTg',
    other: {
      // The first code is the current Search Advisor account, the second an older one.
      'naver-site-verification': [
        'f54dfe75b2c86ee29c8571800b30904558a82b30',
        '493807569d5291f3a0c96f1e91adc161d0d06d1e',
      ],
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
        <GoogleTag ids={EZYBRAND_TAG_IDS} />
      </body>
    </html>
  );
}
