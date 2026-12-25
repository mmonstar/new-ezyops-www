'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Ticker from './Ticker';

// The black intro is shown first, a white circle grows over it, and the white
// banner is what stays.
type Phase = 'intro' | 'circle' | 'banner';

const INTRO_MS = 1000;
const CIRCLE_MS = 1000;

const NAME_CLASS =
  'mb-4 text-[16px] leading-[1.4] font-semibold tablet:mb-5 tablet:text-[20px] desktop:text-[26px]';
const HEADLINE_CLASS =
  'font-display text-[42px] leading-[1.2] font-semibold tablet:text-[60px] desktop:text-[90px] wide:text-[140px]';
const SUBLINE_CLASS =
  'mt-4 text-[20px] leading-[1.2] font-semibold tablet:mt-5 tablet:text-[30px] desktop:text-[50px] wide:text-[60px]';
const TEXT_BOX_CLASS =
  'px-5 pt-[120px] pb-10 tablet:px-[60px] tablet:pb-[100px] desktop:px-20 desktop:pb-[120px] wide:px-[100px]';

function BannerImage({ src, index }: { src: string; index: number }) {
  const tall = index % 2 === 1;
  return (
    <div
      className={`relative w-[280px] shrink-0 overflow-hidden rounded-3xl tablet:w-[400px] ${
        tall ? 'h-[413px] tablet:h-[590px]' : 'h-[364px] tablet:h-[520px]'
      } ${index === 0 ? 'tablet:hidden' : ''}`}
    >
      <Image
        src={src}
        alt=""
        fill
        loading="eager"
        sizes="(min-width: 810px) 400px, 280px"
        className="object-cover"
      />
    </div>
  );
}

export default function BannerSection() {
  const [phase, setPhase] = useState<Phase>('intro');

  useEffect(() => {
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const timers = reduced
      ? [setTimeout(() => setPhase('banner'), 0)]
      : [
          setTimeout(() => setPhase('circle'), INTRO_MS),
          setTimeout(() => setPhase('banner'), INTRO_MS + CIRCLE_MS),
        ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const showBanner = phase === 'banner';

  return (
    <section
      id="main-banner-section"
      className={`overflow-hidden pb-20 tablet:pb-[100px] ${
        showBanner ? 'bg-white text-ink' : 'bg-ink text-white'
      }`}
    >
      {phase === 'circle' && (
        <div
          aria-hidden
          className="fixed top-1/2 left-1/2 z-30 -translate-x-1/2 -translate-y-1/2 animate-intro-circle rounded-full bg-white"
        />
      )}

      {/* Keyed by banner so the text animates in again when the banner changes */}
      <div key={showBanner ? 'banner' : 'intro'} className={TEXT_BOX_CLASS}>
        <h1 className={`${NAME_CLASS} animate-intro-text`}>
          이지브랜드, 기업 홈페이지와 SNS 콘텐츠 제작
        </h1>
        <p className={`${HEADLINE_CLASS} animate-intro-text`}>
          {showBanner ? 'Be Seen. Be Remembered.' : 'Shine a Light on Your Brand.'}
        </p>
        <p className={`${SUBLINE_CLASS} animate-intro-text`}>
          {showBanner
            ? '보이는 것이 곧 가치가 됩니다'
            : '당신의 브랜드에 빛을 비추세요'}
        </p>
      </div>

      <div className="relative h-[413px] tablet:h-[590px]">
        {/* Both rows are mounted from the start so the colour photos are ready */}
        <div
          className={`absolute inset-0 flex items-center gap-5 max-tablet:-left-[245px] tablet:justify-center tablet:gap-10 ${
            showBanner ? 'invisible' : ''
          }`}
        >
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <BannerImage
              key={i}
              index={i}
              src={`/images/ezybrand/intro-${i}.webp`}
            />
          ))}
        </div>
        <Ticker
          duration={20}
          className={`absolute inset-0 ${showBanner ? '' : 'invisible'}`}
        >
          <div className="flex items-center gap-5 pr-5 tablet:gap-10 tablet:pr-10">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <BannerImage
                key={i}
                index={i}
                src={`/images/ezybrand/banner-${i}.webp`}
              />
            ))}
          </div>
        </Ticker>
      </div>
    </section>
  );
}
