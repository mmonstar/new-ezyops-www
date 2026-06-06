'use client';

import type { CSSProperties, ReactNode } from 'react';
import { useInView } from '@/hooks/useInView';

interface FadeInProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export default function FadeIn({
  children,
  className = '',
  delay = 0,
}: FadeInProps) {
  const { ref, inView } = useInView();

  const style: CSSProperties =
    delay > 0 ? { transitionDelay: `${delay}ms` } : {};

  return (
    <div
      ref={ref}
      style={style}
      className={`fade-init ${inView ? 'fade-show' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
