import type { Metadata } from 'next';
import '../globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FloatingSidebar from '@/components/layout/FloatingSidebar';
import GoogleTag from '@/components/analytics/GoogleTag';
import { EZYOPS_URL } from '@/lib/ezyops';
import { ContactModalProvider } from '@/hooks/useContactModal';

export const metadata: Metadata = {
  metadataBase: new URL(EZYOPS_URL),
  title: {
    default: '이지옵스 | 원클릭 커머스 솔루션',
    template: '%s | 이지옵스',
  },
  description:
    '대형 온라인 기업으로 성장을 위한 원클릭 커머스 솔루션, 이지옵스(EzyOps). 1분 만에 시작하는 쇼핑몰 구축부터 운영, 매출통계, 정산까지.',
  keywords: [
    '이지옵스',
    'EzyOps',
    '쇼핑몰 구축',
    '커머스 솔루션',
    '종합몰',
    '엠몬스타',
  ],
  openGraph: {
    title: '이지옵스 | 원클릭 커머스 솔루션',
    description:
      '대형 온라인 기업으로 성장을 위한 원클릭 커머스 솔루션, 이지옵스(EzyOps).',
    images: ['/seo_image.png'],
    type: 'website',
    locale: 'ko_KR',
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
        />
      </head>
      <body>
        <ContactModalProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <FloatingSidebar />
        </ContactModalProvider>
        <GoogleTag />
      </body>
    </html>
  );
}
