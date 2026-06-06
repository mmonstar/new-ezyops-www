'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';

interface CarouselProps {
  images: { src: string; alt: string }[];
  width: number;
  height: number;
  autoAdvanceMs?: number;
  className?: string;
}

export default function Carousel({
  images,
  width,
  height,
  autoAdvanceMs = 4000,
  className = '',
}: CarouselProps) {
  const [index, setIndex] = useState(0);
  const total = images.length;

  const goTo = useCallback(
    (next: number) => {
      setIndex(((next % total) + total) % total);
    },
    [total]
  );

  useEffect(() => {
    if (total <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, autoAdvanceMs);
    return () => clearInterval(timer);
  }, [total, autoAdvanceMs, index]);

  if (total === 0) return null;

  return (
    <div className={`relative overflow-hidden rounded-[24px] ${className}`}>
      <div
        className="flex transition-transform duration-[400ms] ease-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {images.map((img) => (
          <div key={img.src} className="w-full shrink-0">
            <Image
              src={img.src}
              alt={img.alt}
              width={width}
              height={height}
              className="h-auto w-full"
            />
          </div>
        ))}
      </div>

      {total > 1 && (
        <>
          <button
            type="button"
            aria-label="이전 이미지"
            onClick={() => goTo(index - 1)}
            className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-[#101010] shadow transition hover:bg-white"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="다음 이미지"
            onClick={() => goTo(index + 1)}
            className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-[#101010] shadow transition hover:bg-white"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
            {images.map((img, i) => (
              <button
                key={img.src}
                type="button"
                aria-label={`${i + 1}번 이미지로 이동`}
                onClick={() => goTo(i)}
                className={`h-2 rounded-full transition-all duration-[400ms] ${
                  i === index ? 'w-6 bg-[#101010]' : 'w-2 bg-[#101010]/30'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
