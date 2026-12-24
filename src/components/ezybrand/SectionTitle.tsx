import type { ReactNode } from 'react';
import FadeIn from '@/components/ui/FadeIn';

interface SectionTitleProps {
  children: ReactNode;
  /** Shorter copy for phones, where the full title would wrap badly. */
  mobile?: ReactNode;
  className?: string;
}

export default function SectionTitle({
  children,
  mobile,
  className = '',
}: SectionTitleProps) {
  return (
    <FadeIn className={`text-center ${className}`}>
      <h2 className="type-title">
        {mobile ? (
          <>
            <span className="tablet:hidden">{mobile}</span>
            <span className="hidden tablet:inline">{children}</span>
          </>
        ) : (
          children
        )}
      </h2>
    </FadeIn>
  );
}
