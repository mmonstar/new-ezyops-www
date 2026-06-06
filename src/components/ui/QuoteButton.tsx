'use client';

import { useContactModal } from '@/hooks/useContactModal';

interface QuoteButtonProps {
  label?: string;
  inquiryType?: string;
  variant?: 'primary' | 'outline';
  className?: string;
}

export default function QuoteButton({
  label = '견적 요청',
  inquiryType,
  variant = 'primary',
  className = '',
}: QuoteButtonProps) {
  const { open } = useContactModal();

  const base =
    variant === 'primary'
      ? 'rounded-full bg-[#101010] px-8 py-3 text-sm font-semibold text-white transition hover:bg-[#333]'
      : 'rounded-full border border-[#101010] px-8 py-3 text-sm font-semibold text-[#101010] transition hover:bg-[#101010] hover:text-white';

  return (
    <button
      type="button"
      onClick={() => open(inquiryType)}
      className={`${base} ${className}`}
    >
      {label}
    </button>
  );
}
