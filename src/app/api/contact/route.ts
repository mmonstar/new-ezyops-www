import { NextResponse } from 'next/server';
import { Resend } from 'resend';

interface ContactPayload {
  inquiryType?: string;
  mallType?: string;
  ideation?: string;
  name?: string;
  phone?: string;
  email?: string;
  company?: string;
}

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export async function POST(request: Request) {
  let payload: ContactPayload;

  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: '잘못된 요청 형식입니다.' },
      { status: 400 }
    );
  }

  const name = payload.name?.trim() ?? '';
  const phone = payload.phone?.trim() ?? '';
  const email = payload.email?.trim() ?? '';

  if (!name || !phone || !email) {
    return NextResponse.json(
      { error: '담당자명, 연락처, 이메일은 필수 입력 항목입니다.' },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('[contact] RESEND_API_KEY is not configured');
    return NextResponse.json(
      { error: '메일 발송 설정이 완료되지 않았습니다. 잠시 후 다시 시도해주세요.' },
      { status: 500 }
    );
  }

  const to = process.env.CONTACT_EMAIL_TO ?? 'mmonstar@mmonstar.co.kr';
  const from = process.env.CONTACT_EMAIL_FROM ?? 'EzyOps <onboarding@resend.dev>';

  const inquiryType = payload.inquiryType?.trim() || '견적 요청';
  const rows: [string, string][] = [
    ['문의 유형', inquiryType],
    ['쇼핑몰 형태', payload.mallType?.trim() ?? '-'],
    ['담당자명', name],
    ['연락처', phone],
    ['이메일', email],
    ['회사명', payload.company?.trim() ?? '-'],
  ];

  const ideation = payload.ideation?.trim() ?? '-';

  const html = `
    <div style="font-family:Pretendard,Apple SD Gothic Neo,sans-serif;color:#101010;">
      <h2 style="margin-bottom:16px;">[EzyOps] ${escapeHtml(inquiryType)}</h2>
      <table style="border-collapse:collapse;width:100%;max-width:560px;">
        ${rows
          .map(
            ([label, value]) => `
          <tr>
            <td style="padding:8px 12px;border:1px solid #eeeeee;background:#f6fafe;font-weight:600;white-space:nowrap;">${escapeHtml(label)}</td>
            <td style="padding:8px 12px;border:1px solid #eeeeee;">${escapeHtml(value || '-')}</td>
          </tr>`
          )
          .join('')}
        <tr>
          <td style="padding:8px 12px;border:1px solid #eeeeee;background:#f6fafe;font-weight:600;vertical-align:top;">아이데이션</td>
          <td style="padding:8px 12px;border:1px solid #eeeeee;white-space:pre-line;">${escapeHtml(ideation)}</td>
        </tr>
      </table>
    </div>
  `;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `[EzyOps 홈페이지] ${inquiryType} - ${name}`,
      html,
    });

    if (error) {
      console.error('[contact] Resend error:', error);
      return NextResponse.json(
        { error: '메일 발송에 실패했습니다. 잠시 후 다시 시도해주세요.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[contact] Unexpected error:', err);
    return NextResponse.json(
      { error: '메일 발송 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
