'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { useContactModal } from '@/hooks/useContactModal';

const IDEATION_PLACEHOLDER =
  '벤치마킹 사이트:\n컨셉:\n브랜드 수:\n상품 수:\n운영 중 사이트:\n기타:';

const INQUIRY_TYPES = ['견적 요청', '쇼핑몰 이전 지원', '제휴 문의', '기타 문의'];

type SubmitState = 'idle' | 'loading' | 'success' | 'error';

export default function ContactModal() {
  const { isOpen, close, inquiryType } = useContactModal();
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [type, setType] = useState(inquiryType);

  useEffect(() => {
    if (isOpen) {
      setType(inquiryType);
      setSubmitState('idle');
      setErrorMessage('');
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, inquiryType]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    if (isOpen) window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, close]);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      inquiryType: String(formData.get('inquiryType') ?? ''),
      mallType: String(formData.get('mallType') ?? ''),
      ideation: String(formData.get('ideation') ?? ''),
      name: String(formData.get('name') ?? ''),
      phone: String(formData.get('phone') ?? ''),
      email: String(formData.get('email') ?? ''),
      company: String(formData.get('company') ?? ''),
    };

    if (!payload.name.trim() || !payload.phone.trim() || !payload.email.trim()) {
      setSubmitState('error');
      setErrorMessage('담당자명, 연락처, 이메일은 필수 입력 항목입니다.');
      return;
    }

    setSubmitState('loading');
    setErrorMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error ?? '전송에 실패했습니다.');
      }

      setSubmitState('success');
    } catch (err) {
      setSubmitState('error');
      setErrorMessage(
        err instanceof Error ? err.message : '전송 중 오류가 발생했습니다.'
      );
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="견적 요청"
    >
      <button
        type="button"
        aria-label="닫기"
        onClick={close}
        className="absolute inset-0 bg-black/60"
      />

      <div className="relative max-h-[90vh] w-full max-w-[520px] overflow-y-auto rounded-[24px] bg-white p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          aria-label="모달 닫기"
          onClick={close}
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full text-[#4a4a4a] transition hover:bg-[#f6fafe]"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M4 4L14 14M14 4L4 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>

        {submitState === 'success' ? (
          <div className="flex flex-col items-center py-14 text-center">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#e8f1f9]">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12.5L10 17.5L19 7" stroke="#101010" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3 className="mb-2 text-xl font-bold">문의가 접수되었습니다</h3>
            <p className="mb-8 text-sm leading-relaxed text-[#4a4a4a]">
              담당자가 확인 후 빠르게 연락드리겠습니다.
              <br />
              감사합니다.
            </p>
            <button
              type="button"
              onClick={close}
              className="rounded-full bg-[#101010] px-8 py-2.5 text-sm font-semibold text-white transition hover:bg-[#333]"
            >
              확인
            </button>
          </div>
        ) : (
          <>
            <h3 className="mb-1 text-xl font-bold">견적 요청</h3>
            <p className="mb-6 text-sm text-[#4a4a4a]">
              아래 내용을 작성해 주시면 담당자가 빠르게 연락드립니다.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-semibold">문의 유형</span>
                <select
                  name="inquiryType"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="rounded-xl border border-[#eeeeee] bg-white px-4 py-2.5 text-sm outline-none transition focus:border-[#101010]"
                >
                  {INQUIRY_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-semibold">쇼핑몰 형태</span>
                <input
                  type="text"
                  name="mallType"
                  placeholder="예) 브랜드몰, 종합몰, 셀렉트샵"
                  className="rounded-xl border border-[#eeeeee] px-4 py-2.5 text-sm outline-none transition placeholder:text-[#bbbbbb] focus:border-[#101010]"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-semibold">아이데이션</span>
                <textarea
                  name="ideation"
                  rows={6}
                  defaultValue={IDEATION_PLACEHOLDER}
                  className="rounded-xl border border-[#eeeeee] px-4 py-2.5 text-sm leading-relaxed outline-none transition focus:border-[#101010]"
                />
              </label>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-semibold">
                    담당자명 <span className="text-red-500">*</span>
                  </span>
                  <input
                    type="text"
                    name="name"
                    required
                    className="rounded-xl border border-[#eeeeee] px-4 py-2.5 text-sm outline-none transition focus:border-[#101010]"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-semibold">
                    연락처 <span className="text-red-500">*</span>
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="010-0000-0000"
                    className="rounded-xl border border-[#eeeeee] px-4 py-2.5 text-sm outline-none transition placeholder:text-[#bbbbbb] focus:border-[#101010]"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-semibold">
                    이메일 <span className="text-red-500">*</span>
                  </span>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="example@company.com"
                    className="rounded-xl border border-[#eeeeee] px-4 py-2.5 text-sm outline-none transition placeholder:text-[#bbbbbb] focus:border-[#101010]"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-semibold">회사명</span>
                  <input
                    type="text"
                    name="company"
                    className="rounded-xl border border-[#eeeeee] px-4 py-2.5 text-sm outline-none transition focus:border-[#101010]"
                  />
                </label>
              </div>

              {submitState === 'error' && errorMessage && (
                <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={submitState === 'loading'}
                className="mt-2 rounded-full bg-[#101010] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#333] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitState === 'loading' ? '전송 중...' : '문의 보내기'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
