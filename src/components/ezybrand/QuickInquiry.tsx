'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { INQUIRY_SERVICES } from '@/lib/ezybrand';
import { sendEzybrandInquiry } from '@/lib/ezybrandInquiry';

type SubmitState = 'idle' | 'loading' | 'success' | 'error';

const FIELD_CLASS =
  'mt-1.5 block w-full rounded-2xl border border-line bg-white px-3.5 text-[16px] font-medium text-ink placeholder:text-[14px] placeholder:text-ink-faint focus:border-[#0099ff] focus:outline-none';

const INPUTS = [
  { name: 'name', label: '담당자명', type: 'text', autoComplete: 'name', required: true },
  { name: 'phone', label: '연락처', type: 'tel', autoComplete: 'tel', required: true, placeholder: '010-0000-0000' },
  { name: 'email', label: '이메일', type: 'email', autoComplete: 'email', required: true, placeholder: 'example@company.com' },
  { name: 'company', label: '회사명', type: 'text', autoComplete: 'organization', required: false },
];

const REQUIRED = (
  <span aria-hidden className="text-red-500">
    *
  </span>
);

const CLOSE_ICON = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
    <path d="m3 3 10 10M13 3 3 13" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

/** Floating inquiry banner. Opens a short form that is e-mailed straight to us. */
export default function QuickInquiry() {
  const [open, setOpen] = useState(false);
  const [bannerShown, setBannerShown] = useState(true);
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const openForm = () => {
    if (submitState === 'success') setSubmitState('idle');
    setOpen(true);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitState('loading');
    try {
      await sendEzybrandInquiry(e.currentTarget);
      setSubmitState('success');
      setBannerShown(false);
    } catch (err) {
      setSubmitState('error');
      setErrorMessage(
        err instanceof Error ? err.message : '전송 중 오류가 발생했습니다.'
      );
    }
  };

  if (open) {
    return (
      <div className="fixed inset-0 z-30 flex items-center justify-center p-4">
        <button
          type="button"
          tabIndex={-1}
          aria-hidden
          onClick={() => setOpen(false)}
          className="absolute inset-0 bg-black/60"
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-inquiry-title"
          className="relative max-h-full w-full max-w-[520px] overflow-y-auto rounded-3xl bg-white p-6 text-[14px] leading-[1.4] font-semibold tablet:p-8"
        >
          <button
            type="button"
            aria-label="문의창 닫기"
            onClick={() => setOpen(false)}
            className="absolute top-4 right-4 flex size-11 items-center justify-center text-ink-soft"
          >
            {CLOSE_ICON}
          </button>
          <p id="quick-inquiry-title" className="text-[20px] font-bold">
            문의하기
          </p>

          {submitState === 'success' ? (
            <p role="status" className="py-12 text-center text-[16px]">
              문의가 접수되었습니다.
              <br />
              담당자가 즉시 연락을 드리겠습니다.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="mt-1 space-y-4">
              <p className="pr-8 font-medium text-ink-muted">
                문의사항을 남겨주시면 담당자가 즉시 연락을 드립니다.
              </p>
              <label className="block">
                문의 유형
                <select name="service" className={`${FIELD_CLASS} h-11`}>
                  {INQUIRY_SERVICES.map((service) => (
                    <option key={service}>{service}</option>
                  ))}
                  <option>기타 문의</option>
                </select>
              </label>
              <label className="block">
                문의 내용 {REQUIRED}
                <textarea
                  name="message"
                  required
                  autoFocus
                  maxLength={5000}
                  placeholder="궁금한 점이나 원하시는 내용을 적어주세요."
                  className={`${FIELD_CLASS} h-32 resize-none py-3`}
                />
              </label>
              <div className="grid grid-cols-2 gap-x-4 gap-y-4">
                {INPUTS.map(({ label, ...input }) => (
                  <label key={input.name} className="block">
                    {label} {input.required && REQUIRED}
                    <input
                      {...input}
                      maxLength={200}
                      className={`${FIELD_CLASS} h-11`}
                    />
                  </label>
                ))}
              </div>
              {submitState === 'error' && (
                <p role="alert" className="text-red-600">
                  {errorMessage}
                </p>
              )}
              <button
                type="submit"
                disabled={submitState === 'loading'}
                className="h-12 w-full rounded-full bg-ink text-[16px] text-white transition-colors duration-200 hover:bg-[#333] disabled:opacity-60"
              >
                {submitState === 'loading' ? '보내는 중…' : '문의 보내기'}
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      {bannerShown && (
        <div className="absolute right-[64px] bottom-0 flex w-[232px] items-start rounded-2xl bg-[#fbe100] text-ink shadow-[0_4px_24px_rgba(0,0,0,0.2)]">
          <button
            type="button"
            onClick={openForm}
            className="flex-1 py-3.5 pl-4 text-left text-[14px] leading-[1.4] font-medium"
          >
            <span className="block text-[17px] font-bold">문의하기</span>
            문의사항을 남겨주시면 담당자가 즉시 연락을 드립니다.
          </button>
          <button
            type="button"
            aria-label="안내 닫기"
            onClick={() => setBannerShown(false)}
            className="flex size-10 shrink-0 items-center justify-center"
          >
            {CLOSE_ICON}
          </button>
        </div>
      )}
      <button
        type="button"
        onClick={openForm}
        className="flex size-[52px] items-center justify-center rounded-full bg-[#fbe100] text-[13px] leading-[1.2] font-bold text-ink shadow-[0_0_8px_rgba(0,0,0,0.2)]"
      >
        문의
        <br />
        하기
      </button>
    </div>
  );
}
