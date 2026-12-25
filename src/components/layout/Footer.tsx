'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-[#eeeeee] bg-[#f6fafe]">
      <div className="mx-auto max-w-[1200px] px-5 py-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="mb-4 text-lg font-extrabold tracking-tight">EzyOps</p>
            <div className="mb-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <Link
                href="/policy?type=1"
                className="font-medium text-[#4a4a4a] transition hover:text-[#101010]"
              >
                이용약관
              </Link>
              <Link
                href="/policy?type=3"
                className="font-semibold text-[#101010]"
              >
                개인정보처리방침
              </Link>
              <a
                href="https://brand.ezyops.co.kr/"
                className="font-medium text-[#4a4a4a] transition hover:text-[#101010]"
              >
                이지브랜드 | 기업 홈페이지 제작
              </a>
            </div>
            <address className="text-xs not-italic leading-relaxed text-[#4a4a4a]">
              (주)엠몬스타 | 대표: 장한필 | 사업자등록번호: 792-81-00850 |
              통신판매업신고: 2022-성남수정-0891
              <br />
              경기도 성남시 수정구 금토동 422-1 판교이노베이션랩 601~604호 |{' '}
              <a href="mailto:mmonstar@mmonstar.co.kr" className="underline">
                mmonstar@mmonstar.co.kr
              </a>
            </address>
          </div>

          <div>
            <label className="flex flex-col gap-2 text-xs text-[#4a4a4a]">
              <span className="font-semibold">패밀리 사이트</span>
              <select
                defaultValue=""
                onChange={(e) => {
                  if (e.target.value) {
                    window.open(e.target.value, '_blank', 'noopener');
                    e.target.value = '';
                  }
                }}
                className="w-56 rounded-xl border border-[#eeeeee] bg-white px-4 py-2.5 text-sm outline-none transition focus:border-[#101010]"
              >
                <option value="" disabled>
                  사이트 선택
                </option>
                <option value="https://brand.ezyops.co.kr">이지브랜드</option>
              </select>
            </label>
          </div>
        </div>

        <p className="mt-10 text-xs text-[#999]">
          &copy;M.MONSTAR. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
