'use client';

import type { MouseEvent, ReactNode } from 'react';

interface TickerProps {
  children: ReactNode;
  /** Seconds for one full pass of the content. */
  duration: number;
  reverse?: boolean;
  /** Playback speed while the pointer is over the ticker. */
  hoverRate?: number;
  className?: string;
}

/** Endless horizontal ticker: the content is rendered twice and moved by half. */
export default function Ticker({
  children,
  duration,
  reverse = false,
  hoverRate = 1,
  className = '',
}: TickerProps) {
  const setRate = (e: MouseEvent<HTMLDivElement>, rate: number) => {
    e.currentTarget
      .getAnimations()
      .forEach((animation) => animation.updatePlaybackRate(rate));
  };

  return (
    <div className={`overflow-hidden ${className}`}>
      <div
        className="flex w-max animate-ticker"
        style={{
          animationDuration: `${duration}s`,
          animationDirection: reverse ? 'reverse' : 'normal',
        }}
        onMouseEnter={(e) => setRate(e, hoverRate)}
        onMouseLeave={(e) => setRate(e, 1)}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
