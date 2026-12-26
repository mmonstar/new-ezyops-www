'use client';

import { useEffect, useRef, useState } from 'react';

export const HOME_SECTIONS = [
  { id: 'structure', label: '구조 및 스펙' },
  { id: 'service', label: 'SIX 서비스' },
  { id: 'design', label: '디자인' },
  { id: 'function', label: '기능' },
  { id: 'ezyhub', label: '이지허브' },
  { id: 'shopping', label: '쇼핑' },
  { id: 'expansion', label: '무한확장' },
  { id: 'seller', label: '이지몰 셀러' },
  { id: 'sales', label: '매출통계' },
  { id: 'calculate', label: '정산 관리' },
  { id: 'app', label: '모바일 앱' },
  { id: 'relocation', label: '쇼핑몰 이전' },
  { id: 'faq', label: '자주 묻는 질문' },
] as const;

export default function AnchorNav() {
  const [activeId, setActiveId] = useState<string>('');
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );

    HOME_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!activeId || !navRef.current) return;
    const link = navRef.current.querySelector<HTMLAnchorElement>(
      `a[href="#${activeId}"]`
    );
    link?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }, [activeId]);

  return (
    <nav
      ref={navRef}
      aria-label="섹션 바로가기"
      className="no-scrollbar sticky top-16 z-30 overflow-x-auto border-b border-[#eeeeee] bg-white/90 backdrop-blur"
    >
      <div className="mx-auto flex max-w-[1200px] gap-1 px-5">
        {HOME_SECTIONS.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            className={`shrink-0 whitespace-nowrap border-b-2 px-3 py-3.5 text-sm transition-colors duration-[400ms] ${
              activeId === id
                ? 'border-[#101010] font-bold text-[#101010]'
                : 'border-transparent font-medium text-[#4a4a4a] hover:text-[#101010]'
            }`}
          >
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}
