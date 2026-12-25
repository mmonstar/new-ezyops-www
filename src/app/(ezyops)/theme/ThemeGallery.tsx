'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import FadeIn from '@/components/ui/FadeIn';
import QuoteButton from '@/components/ui/QuoteButton';

const THEMES = [
  { id: 'a', name: 'Fashion A', thumb: '/images/join_theme_a.jpg', preview: '/images/theme_preview_fashiona_pc.jpg' },
  { id: 'b', name: 'Fashion B', thumb: '/images/join_theme_b.jpg', preview: '/images/theme_preview_fashionb_pc.jpg' },
  { id: 'c', name: 'Stuff', thumb: '/images/join_theme_c.jpg', preview: '/images/theme_preview_stuff_pc.jpg' },
  { id: 'd', name: 'Template D', thumb: '/images/join_theme_d.jpg', preview: '/images/theme_preview_templated_pc.jpg' },
  { id: 'e', name: 'Template E', thumb: '/images/join_theme_e.jpg', preview: '/images/theme_preview_templatee_pc.jpg' },
  { id: 'f', name: 'Template F', thumb: '/images/join_theme_f.jpg', preview: '/images/theme_preview_templatef_pc.jpg' },
  { id: 'g', name: 'Template G', thumb: '/images/join_theme_g.jpg', preview: '/images/theme_preview_templateg_pc.jpg' },
  { id: 'h', name: 'Template H', thumb: '/images/join_theme_h.jpg', preview: '/images/theme_preview_templateh_pc.jpg' },
  { id: 'i', name: 'Template I', thumb: '/images/join_theme_i.jpg', preview: '/images/theme_preview_templatei_pc.jpg' },
  { id: 'j', name: 'Template J', thumb: '/images/join_theme_j.jpg', preview: '/images/theme_preview_templatej_pc.jpg' },
  { id: 'k', name: 'Template K', thumb: '/images/join_theme_k.jpg', preview: '/images/theme_preview_templatek_pc.jpg' },
] as const;

type Theme = (typeof THEMES)[number];

export default function ThemeGallery() {
  const [selected, setSelected] = useState<Theme | null>(null);

  useEffect(() => {
    document.body.style.overflow = selected ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selected]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5">
        <FadeIn>
          <h1 className="mb-4 text-center text-3xl font-bold">테마</h1>
          <p className="mb-14 text-center text-base leading-relaxed text-[#4a4a4a]">
            업종과 컨셉에 맞는 테마를 선택하면 쇼핑몰의 절반은 완성입니다.
            <br className="hidden sm:block" />
            테마를 클릭하면 PC 화면 미리보기를 확인할 수 있습니다.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {THEMES.map((theme, i) => (
            <FadeIn key={theme.id} delay={(i % 3) * 80}>
              <button
                type="button"
                onClick={() => setSelected(theme)}
                className="group block w-full overflow-hidden rounded-[24px] border border-[#eeeeee] text-left transition hover:border-[#101010]"
              >
                <div className="overflow-hidden">
                  <Image
                    src={theme.thumb}
                    alt={`${theme.name} 테마`}
                    width={400}
                    height={500}
                    className="h-auto w-full transition-transform duration-[400ms] group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-center justify-between p-5">
                  <h3 className="text-base font-bold">{theme.name}</h3>
                  <span className="text-xs font-semibold text-[#4a4a4a] transition group-hover:text-[#101010]">
                    미리보기 →
                  </span>
                </div>
              </button>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-16 text-center">
          <QuoteButton className="px-12" />
        </FadeIn>
      </div>

      {/* Preview modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${selected.name} 테마 미리보기`}
        >
          <button
            type="button"
            aria-label="닫기"
            onClick={() => setSelected(null)}
            className="absolute inset-0 bg-black/70"
          />
          <div className="relative max-h-[90vh] w-full max-w-[960px] overflow-hidden rounded-[24px] bg-white">
            <div className="flex items-center justify-between border-b border-[#eeeeee] px-6 py-4">
              <h3 className="text-base font-bold">{selected.name} — PC 미리보기</h3>
              <button
                type="button"
                aria-label="미리보기 닫기"
                onClick={() => setSelected(null)}
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#4a4a4a] transition hover:bg-[#f6fafe]"
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <path d="M4 4L14 14M14 4L4 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <div className="max-h-[calc(90vh-65px)] overflow-y-auto">
              <Image
                src={selected.preview}
                alt={`${selected.name} 테마 PC 화면`}
                width={1920}
                height={6000}
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
