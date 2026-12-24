'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useContactModal } from '@/hooks/useContactModal';

const SUPPORT_MENU = [
  {
    label: '시작 가이드',
    href: 'https://docs-scm.mmonstar.co.kr/ezyops/01-01/',
    external: true,
  },
  { label: '동영상 가이드', href: '/guide', external: false },
  { label: '견적 요청', href: null, external: false },
  { label: '쇼핑몰 이전 지원', href: '/support', external: false },
  {
    label: '블로그',
    href: 'https://blog.naver.com/mmonstar_solution',
    external: true,
  },
  {
    label: '이지옵스 소개서',
    href: '/files/이지옵스_제안서.pdf',
    external: true,
  },
] as const;

export default function Header() {
  const { open } = useContactModal();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const [extraOpen, setExtraOpen] = useState(false);

  // Close every menu on navigation. Done during render (not in an effect) so
  // the new route never paints a frame with the previous page's menu open.
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMobileOpen(false);
    setSupportOpen(false);
    setExtraOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const navLinkClass = (href: string) =>
    `text-sm font-medium transition hover:text-[#101010] ${
      pathname === href ? 'text-[#101010]' : 'text-[#4a4a4a]'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-[#eeeeee] bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5">
        <h1 className="text-xl font-extrabold tracking-tight">
          <Link href="/">EzyOps</Link>
        </h1>

        {/* Desktop GNB */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="주요 메뉴">
          <a
            href="https://docs-scm.mmonstar.co.kr/manual/01-02-01-managers/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-[#4a4a4a] transition hover:text-[#101010]"
          >
            주요기능
          </a>
          <Link href="/plan" className={navLinkClass('/plan')}>
            플랜
          </Link>
          <Link href="/theme" className={navLinkClass('/theme')}>
            테마
          </Link>
          <Link href="/reference" className={navLinkClass('/reference')}>
            레퍼런스
          </Link>

          {/* 고객지원 dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setSupportOpen((v) => !v);
                setExtraOpen(false);
              }}
              className="flex items-center gap-1 text-sm font-medium text-[#4a4a4a] transition hover:text-[#101010]"
              aria-expanded={supportOpen}
            >
              고객지원
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true" className={`transition-transform duration-[400ms] ${supportOpen ? 'rotate-180' : ''}`}>
                <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            {supportOpen && (
              <div className="absolute left-1/2 top-full mt-3 w-48 -translate-x-1/2 rounded-2xl border border-[#eeeeee] bg-white py-2 shadow-lg">
                {SUPPORT_MENU.map((item) =>
                  item.href === null ? (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => {
                        setSupportOpen(false);
                        open();
                      }}
                      className="block w-full px-5 py-2.5 text-left text-sm text-[#4a4a4a] transition hover:bg-[#f6fafe] hover:text-[#101010]"
                    >
                      {item.label}
                    </button>
                  ) : item.external ? (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block px-5 py-2.5 text-sm text-[#4a4a4a] transition hover:bg-[#f6fafe] hover:text-[#101010]"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setSupportOpen(false)}
                      className="block px-5 py-2.5 text-sm text-[#4a4a4a] transition hover:bg-[#f6fafe] hover:text-[#101010]"
                    >
                      {item.label}
                    </Link>
                  )
                )}
              </div>
            )}
          </div>

          {/* 부가서비스 dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setExtraOpen((v) => !v);
                setSupportOpen(false);
              }}
              className="flex items-center gap-1 text-sm font-medium text-[#4a4a4a] transition hover:text-[#101010]"
              aria-expanded={extraOpen}
            >
              부가서비스
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true" className={`transition-transform duration-[400ms] ${extraOpen ? 'rotate-180' : ''}`}>
                <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            {extraOpen && (
              <div className="absolute left-1/2 top-full mt-3 w-64 -translate-x-1/2 rounded-2xl border border-[#eeeeee] bg-white py-2 shadow-lg">
                <a
                  href="https://brand.ezyops.co.kr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block px-5 py-3 transition hover:bg-[#f6fafe]"
                >
                  <span className="block text-sm font-semibold text-[#101010]">
                    이지브랜드
                  </span>
                  <span className="mt-0.5 block text-xs text-[#4a4a4a]">
                    브랜드 홈페이지·SNS구축 솔루션
                  </span>
                </a>
              </div>
            )}
          </div>
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => open()}
            className="hidden rounded-full bg-[#101010] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#333] lg:block"
          >
            견적 요청
          </button>

          {/* Mobile hamburger */}
          <button
            type="button"
            aria-label={mobileOpen ? '메뉴 닫기' : '메뉴 열기'}
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center lg:hidden"
          >
            {mobileOpen ? (
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                <path d="M5 5L17 17M17 5L5 17" stroke="#101010" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                <path d="M3 6H19M3 11H19M3 16H19" stroke="#101010" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu — portaled to <body> because the header's backdrop-blur
          makes it the containing block for fixed descendants, which would
          collapse this overlay (top-16 + bottom-0) to 0 height. */}
      {mobileOpen && createPortal(
        <div className="fixed inset-x-0 bottom-0 top-16 z-50 overflow-y-auto bg-white px-5 py-6 lg:hidden">
          <nav className="flex flex-col" aria-label="모바일 메뉴">
            <a
              href="https://docs-scm.mmonstar.co.kr/manual/01-02-01-managers/"
              target="_blank"
              rel="noopener noreferrer"
              className="border-b border-[#eeeeee] py-4 text-base font-semibold"
            >
              주요기능
            </a>
            <Link href="/plan" className="border-b border-[#eeeeee] py-4 text-base font-semibold">
              플랜
            </Link>
            <Link href="/theme" className="border-b border-[#eeeeee] py-4 text-base font-semibold">
              테마
            </Link>
            <Link href="/reference" className="border-b border-[#eeeeee] py-4 text-base font-semibold">
              레퍼런스
            </Link>

            <div className="border-b border-[#eeeeee] py-4">
              <p className="mb-2 text-base font-semibold">고객지원</p>
              <div className="flex flex-col gap-1">
                {SUPPORT_MENU.map((item) =>
                  item.href === null ? (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        open();
                      }}
                      className="py-1.5 text-left text-sm text-[#4a4a4a]"
                    >
                      {item.label}
                    </button>
                  ) : item.external ? (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-1.5 text-sm text-[#4a4a4a]"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="py-1.5 text-sm text-[#4a4a4a]"
                    >
                      {item.label}
                    </Link>
                  )
                )}
              </div>
            </div>

            <div className="border-b border-[#eeeeee] py-4">
              <p className="mb-2 text-base font-semibold">부가서비스</p>
              <a
                href="https://brand.ezyops.co.kr"
                target="_blank"
                rel="noopener noreferrer"
                className="block py-1.5 text-sm text-[#4a4a4a]"
              >
                이지브랜드{' '}
                <span className="text-xs text-[#999]">
                  브랜드 홈페이지·SNS구축 솔루션
                </span>
              </a>
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                open();
              }}
              className="mt-6 rounded-full bg-[#101010] px-6 py-3 text-sm font-semibold text-white"
            >
              견적 요청
            </button>
          </nav>
        </div>,
        document.body
      )}
    </header>
  );
}
