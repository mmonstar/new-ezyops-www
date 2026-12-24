'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { PROBLEMS } from './problems';

const INTERVAL_MS = 2000;
const SWIPE_PX = 40;

/** Phone version of the three problem cards. */
export default function ProblemSlideshow() {
  const [index, setIndex] = useState(0);
  const touchStart = useRef<number | null>(null);

  const move = (step: number) =>
    setIndex((i) => (i + step + PROBLEMS.length) % PROBLEMS.length);

  // Restarts on every change, so a manual move also gets its full interval.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setTimeout(
      () => setIndex((i) => (i + 1) % PROBLEMS.length),
      INTERVAL_MS
    );
    return () => clearTimeout(timer);
  }, [index]);

  return (
    <div
      className="relative w-full max-w-[350px] overflow-hidden tablet:hidden"
      onTouchStart={(e) => {
        touchStart.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStart.current === null) return;
        const moved = e.changedTouches[0].clientX - touchStart.current;
        if (Math.abs(moved) > SWIPE_PX) move(moved < 0 ? 1 : -1);
        touchStart.current = null;
      }}
    >
      <div
        className="flex transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {PROBLEMS.map(({ question, image, result }, i) => (
          <div
            key={result}
            aria-hidden={i !== index}
            className="flex w-full shrink-0 flex-col items-center gap-6 rounded-3xl border border-ink-soft bg-white/8 p-8 text-center"
          >
            <p className="type-lead whitespace-pre-line">{question}</p>
            <div className="flex flex-col items-center gap-2.5">
              <Image src={image} alt="" width={200} height={200} />
              <p className="text-[24px] leading-[1.4] font-semibold">{result}</p>
            </div>
          </div>
        ))}
      </div>
      {[-1, 1].map((step) => (
        <button
          key={step}
          type="button"
          aria-label={step < 0 ? '이전' : '다음'}
          onClick={() => move(step)}
          className={`absolute top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/20 ${
            step < 0 ? 'left-5' : 'right-5'
          }`}
        >
          <svg width="40" height="40" fill="none" aria-hidden>
            <path
              d={
                step < 0
                  ? 'M22.5 12.5 15 20l7.5 7.5'
                  : 'M17.5 12.5 25 20l-7.5 7.5'
              }
              stroke="#fff"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      ))}
    </div>
  );
}
