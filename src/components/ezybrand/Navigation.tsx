'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  NAV_ITEMS,
  ezybrandContact,
  ezybrandHome,
} from '@/lib/ezybrand';

// When the banner has turned from the black intro to white.
const DARK_INTRO_MS = 2000;

interface NavigationProps {
  /** Transparent with white text while the black intro is showing. */
  startsOnDark?: boolean;
}

export default function Navigation({ startsOnDark = false }: NavigationProps) {
  const [onDark, setOnDark] = useState(startsOnDark);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!startsOnDark) return;
    // A reload can restore a scroll position below the intro, and with reduced
    // motion there is no intro: both need the white bar straight away.
    const skip =
      window.scrollY > 0 ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = setTimeout(() => setOnDark(false), skip ? 0 : DARK_INTRO_MS);
    const onScroll = () => setOnDark(false);
    window.addEventListener('scroll', onScroll, { once: true, passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [startsOnDark]);

  const white = !onDark || open;
  const close = () => setOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-20 transition-colors duration-200 ${
        white ? 'bg-white text-ink' : 'text-white'
      }`}
    >
      <div className="flex h-16 items-center justify-between pr-2.5 pl-5 desktop:h-[74px] desktop:pr-5">
        <Link
          href={ezybrandHome}
          onClick={close}
          className="text-[26px] leading-[1.2] font-extrabold"
        >
          EzyBrand
        </Link>

        <nav className="hidden items-center gap-9 desktop:flex">
          {NAV_ITEMS.map(({ id, label }) => (
            <Link
              key={id}
              href={`${ezybrandHome}#${id}`}
              className="text-[16px] font-semibold"
            >
              {label}
            </Link>
          ))}
          <Link
            href={ezybrandContact}
            className={`ml-1 rounded-full px-8 py-[9px] text-[16px] font-medium transition-colors duration-200 ${
              white ? 'bg-ink text-white' : 'bg-white text-ink'
            }`}
          >
            문의하기
          </Link>
        </nav>

        <button
          type="button"
          aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
          aria-expanded={open}
          aria-controls="ezybrand-mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="relative size-11 desktop:hidden"
        >
          <span
            className={`absolute top-1/2 left-3 h-0.5 w-5 rounded-full bg-current transition-transform duration-200 ${
              open ? 'rotate-45' : '-translate-y-1.5'
            }`}
          />
          <span
            className={`absolute top-1/2 left-3 h-0.5 w-5 rounded-full bg-current transition-transform duration-200 ${
              open ? '-rotate-45' : 'translate-y-1.5'
            }`}
          />
        </button>
      </div>

      {open && (
        <nav
          id="ezybrand-mobile-menu"
          className="flex max-h-[calc(100dvh-64px)] flex-col items-center gap-5 overflow-y-auto border-b border-line bg-white px-5 pt-5 pb-8 desktop:hidden"
        >
          {NAV_ITEMS.map(({ id, label }) => (
            <Link
              key={id}
              href={`${ezybrandHome}#${id}`}
              onClick={close}
              className="text-[20px] leading-[1.4] font-semibold"
            >
              {label}
            </Link>
          ))}
          <Link
            href={ezybrandContact}
            onClick={close}
            className="mt-2 rounded-full bg-ink px-8 py-2.5 text-[16px] font-medium text-white"
          >
            문의하기
          </Link>
        </nav>
      )}
    </header>
  );
}
