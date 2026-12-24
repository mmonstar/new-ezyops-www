import type { Metadata } from 'next';
import Footer from '@/components/ezybrand/Footer';
import InquiryForm from '@/components/ezybrand/InquiryForm';
import Navigation from '@/components/ezybrand/Navigation';

export const metadata: Metadata = {
  title: '문의하기 | 이지브랜드',
  alternates: { canonical: '/contact' },
  robots: { index: false },
};

export default function EzybrandContactPage() {
  return (
    <>
      <Navigation />
      <main className="px-5 pt-[120px] pb-[120px] tablet:px-[60px] desktop:px-[100px] desktop:py-40">
        <div className="pb-[60px] text-center desktop:pb-20">
          <h1 className="type-title">
            당신의 브랜드 시작,
            <br />
            이지브랜드와 함께 하세요.
          </h1>
          <p className="type-body-lg mt-4 text-ink-muted">
            아래 양식을 작성해주시면 빠르게 연락드리겠습니다.
          </p>
        </div>
        <InquiryForm />
      </main>
      <Footer />
    </>
  );
}
