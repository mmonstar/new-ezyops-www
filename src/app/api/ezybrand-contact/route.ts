import { NextResponse } from 'next/server';
import { Resend } from 'resend';

// Form field name, label used in the e-mail, and whether it must be filled in.
// The floating quick form leaves the company optional.
const FIELDS = [
  ['company', '회사명', false],
  ['name', '담당자 이름', true],
  ['phone', '휴대폰 번호', true],
  ['email', '이메일', true],
  ['service', '서비스 선택', true],
  ['reference', '레퍼런스 사이트', false],
  ['message', '문의 내용', true],
] as const;

type FieldName = (typeof FIELDS)[number][0];

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const errorResponse = (error: string, status: number) =>
  NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  let body: Record<string, unknown> | null;
  try {
    body = await request.json();
  } catch {
    body = null;
  }
  if (!body || typeof body !== 'object') {
    return errorResponse('잘못된 요청 형식입니다.', 400);
  }

  const values = {} as Record<FieldName, string>;
  for (const [name, label, required] of FIELDS) {
    const raw = body[name];
    values[name] = typeof raw === 'string' ? raw.trim() : '';
    if (required && !values[name]) {
      return errorResponse(`${label} 항목을 입력해주세요.`, 400);
    }
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('[ezybrand-contact] RESEND_API_KEY is not configured');
    return errorResponse(
      '메일 발송 설정이 완료되지 않았습니다. 잠시 후 다시 시도해주세요.',
      500
    );
  }

  const to = process.env.CONTACT_EMAIL_TO ?? 'mmonstar@mmonstar.co.kr';
  const from = process.env.CONTACT_EMAIL_FROM ?? 'EzyOps <onboarding@resend.dev>';

  const html = `
    <div style="font-family:Pretendard,Apple SD Gothic Neo,sans-serif;color:#101010;">
      <h2 style="margin-bottom:16px;">[이지브랜드] ${escapeHtml(values.service)}</h2>
      <table style="border-collapse:collapse;width:100%;max-width:560px;">
        ${FIELDS.map(
          ([name, label]) => `
          <tr>
            <td style="padding:8px 12px;border:1px solid #eeeeee;background:#f6fafe;font-weight:600;white-space:nowrap;vertical-align:top;">${label}</td>
            <td style="padding:8px 12px;border:1px solid #eeeeee;white-space:pre-line;">${escapeHtml(values[name] || '-')}</td>
          </tr>`
        ).join('')}
      </table>
    </div>
  `;

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from,
      to,
      replyTo: values.email,
      subject: `[이지브랜드 홈페이지] ${values.service} - ${`${values.company} ${values.name}`.trim()}`,
      html,
    });

    if (error) {
      console.error('[ezybrand-contact] Resend error:', error);
      return errorResponse(
        '메일 발송에 실패했습니다. 잠시 후 다시 시도해주세요.',
        502
      );
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[ezybrand-contact] Unexpected error:', err);
    return errorResponse('메일 발송 중 오류가 발생했습니다.', 500);
  }
}
