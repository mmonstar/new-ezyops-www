'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { trackEzybrandInquirySubmitted } from '@/lib/analytics';
import { INQUIRY_SERVICES, ezybrandHome } from '@/lib/ezybrand';

type SubmitState = 'idle' | 'loading' | 'success' | 'error';

const FIELD_CLASS =
  'mt-2.5 block h-[52px] w-full rounded-[10px] border border-line bg-field px-3.5 text-[16px] text-ink placeholder:text-ink-faint focus:border-[#0099ff] focus:outline-none';

const INPUTS = [
  { name: 'company', label: '회사명', type: 'text', placeholder: '회사명을 입력하세요', autoComplete: 'organization' },
  { name: 'name', label: '담당자 이름', type: 'text', placeholder: '담당자 이름을 입력하세요', autoComplete: 'name' },
  { name: 'phone', label: '휴대폰 번호', type: 'tel', placeholder: '휴대폰 번호를 입력하세요', autoComplete: 'tel' },
  { name: 'email', label: 'Email', type: 'email', placeholder: '이메일 주소를 입력하세요', autoComplete: 'email' },
];

export default function InquiryForm() {
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const payload = Object.fromEntries(new FormData(e.currentTarget));

    setSubmitState('loading');
    setErrorMessage('');

    try {
      const res = await fetch('/api/ezybrand-contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error ?? '전송에 실패했습니다.');
      }

      trackEzybrandInquirySubmitted();
      setSubmitState('success');
    } catch (err) {
      setSubmitState('error');
      setErrorMessage(
        err instanceof Error ? err.message : '전송 중 오류가 발생했습니다.'
      );
    }
  };

  if (submitState === 'success') {
    return (
      <div role="status" className="mx-auto max-w-[1000px] rounded-3xl bg-field px-8 py-[60px] text-center">
        <p className="type-subheading">문의가 접수되었습니다.</p>
        <p className="type-body-fixed mt-2 text-ink-muted">
          확인 후 빠르게 연락드리겠습니다.
        </p>
        <Link
          href={ezybrandHome}
          className="type-body-fixed mt-8 inline-block rounded-full bg-ink px-8 py-2.5 text-white"
        >
          홈으로
        </Link>
      </div>
    );
  }

  const loading = submitState === 'loading';

  return (
    <form
      onSubmit={handleSubmit}
      className="type-body-fixed mx-auto max-w-[1000px] space-y-8 text-[#5c5c5c]"
    >
      <div className="grid gap-x-6 gap-y-8 tablet:grid-cols-2">
        {INPUTS.map(({ label, ...input }) => (
          <label key={input.name} className="block">
            {label}
            <input {...input} required maxLength={200} className={FIELD_CLASS} />
          </label>
        ))}
      </div>

      <label className="block">
        서비스 선택
        <span className="relative block">
          <select
            name="service"
            required
            defaultValue=""
            className={`${FIELD_CLASS} appearance-none invalid:text-ink-faint`}
          >
            <option value="" disabled>
              원하시는 서비스를 선택하세요
            </option>
            {INQUIRY_SERVICES.map((service) => (
              <option key={service}>{service}</option>
            ))}
          </select>
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden
            className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2"
          >
            <path d="m3 6 5 5 5-5" stroke="#999" strokeWidth="1.5" />
          </svg>
        </span>
      </label>

      <label className="block">
        문의 내용
        <textarea
          name="message"
          required
          maxLength={5000}
          placeholder="문의 내용을 입력하세요."
          className={`${FIELD_CLASS} h-[100px] min-h-[100px] resize-y py-3`}
        />
      </label>

      <label className="block">
        레퍼런스로 참고할 사이트 <span className="text-brand">(선택)</span>
        <input
          name="reference"
          type="text"
          inputMode="url"
          maxLength={500}
          placeholder="참고할 만한 사이트 주소를 입력하세요 (URL)"
          className={FIELD_CLASS}
        />
      </label>

      {submitState === 'error' && (
        <p role="alert" className="text-red-600">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="flex h-[52px] w-full items-center justify-center rounded-[10px] bg-ink text-white transition-colors duration-200 hover:bg-[#333]"
      >
        {loading ? (
          <span
            role="status"
            aria-label="전송 중"
            className="size-5 animate-spin rounded-full border-2 border-white/30 border-t-white"
          />
        ) : (
          '문의하기'
        )}
      </button>
    </form>
  );
}
