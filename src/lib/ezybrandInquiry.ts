import { trackEzybrandInquirySubmitted } from '@/lib/analytics';

/** E-mails an inquiry to 엠몬스타. Throws an Error with a message for the visitor. */
export async function sendEzybrandInquiry(form: HTMLFormElement) {
  const res = await fetch('/api/ezybrand-contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(Object.fromEntries(new FormData(form))),
  });

  if (!res.ok) {
    const data = await res.json().catch(() => null);
    throw new Error(data?.error ?? '전송에 실패했습니다.');
  }

  trackEzybrandInquirySubmitted();
}
