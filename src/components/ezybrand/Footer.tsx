'use client';

import { trackEzybrandKakaoClick } from '@/lib/analytics';
import { KAKAO_CHAT_URL } from '@/lib/ezybrand';

export default function Footer() {
  return (
    <footer className="type-body-fixed space-y-2 border-t border-line bg-white px-[30px] py-10 text-ink-soft desktop:px-10 desktop:py-[50px]">
      <p className="text-ink">(주)엠몬스타</p>
      <p>대표: 장한필</p>
      <p>사업자등록번호: 792-81-00850</p>
      <p>주소: 경기도 성남시 수정구 금토동 422-1 판교이노베이션랩 603~604호</p>
      <p>
        이메일:{' '}
        <a href="mailto:mmonstar@mmonstar.co.kr">mmonstar@mmonstar.co.kr</a>
      </p>
      <p className="flex flex-col gap-2 tablet:flex-row tablet:items-center tablet:gap-3">
        <a
          href={KAKAO_CHAT_URL}
          target="_blank"
          rel="noopener"
          onClick={trackEzybrandKakaoClick}
          className="underline"
        >
          카카오톡 상담하기
        </a>
        <span aria-hidden className="hidden h-3 w-px bg-[#cdcdcd] tablet:block" />
        <span>F. 031-8023-9667</span>
      </p>
      <p className="text-ink-faint">©M.MONSTAR. All rights reserved.</p>
    </footer>
  );
}
