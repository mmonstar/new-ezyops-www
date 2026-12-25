import type { Metadata } from 'next';
import Link from 'next/link';
import FadeIn from '@/components/ui/FadeIn';

type PolicyProps = { searchParams: Promise<{ type?: string }> };

export async function generateMetadata({
  searchParams,
}: PolicyProps): Promise<Metadata> {
  const { type } = await searchParams;
  return {
    title: '약관 및 정책',
    description: '이지옵스 이용약관 및 개인정보처리방침 안내.',
    // The terms are the default tab; the privacy policy is separate content.
    alternates: { canonical: type === '3' ? '/policy?type=3' : '/policy' },
  };
}

const TERMS_SECTIONS = [
  {
    title: '제1조 (목적)',
    body: '본 약관은 (주)엠몬스타(이하 "회사")가 제공하는 이지옵스(EzyOps) 서비스(이하 "서비스")의 이용과 관련하여 회사와 이용자 간의 권리, 의무 및 책임사항, 기타 필요한 사항을 규정함을 목적으로 합니다.',
  },
  {
    title: '제2조 (정의)',
    body: '1. "서비스"란 회사가 제공하는 커머스 솔루션 및 이에 부수하는 제반 서비스를 의미합니다.\n2. "이용자"란 본 약관에 따라 회사가 제공하는 서비스를 이용하는 고객을 말합니다.\n3. "계약"이란 서비스 이용을 위해 회사와 이용자 간에 체결하는 이용계약을 말합니다.',
  },
  {
    title: '제3조 (약관의 효력 및 변경)',
    body: '1. 본 약관은 서비스 화면에 게시하거나 기타의 방법으로 이용자에게 공지함으로써 효력이 발생합니다.\n2. 회사는 관련 법령을 위배하지 않는 범위에서 본 약관을 개정할 수 있으며, 개정 시 적용일자 및 개정사유를 명시하여 사전에 공지합니다.',
  },
  {
    title: '제4조 (서비스의 제공 및 변경)',
    body: '1. 회사는 쇼핑몰 구축, 운영 관리, 매출 통계, 정산 관리 등의 서비스를 제공합니다.\n2. 회사는 운영상, 기술상의 필요에 따라 제공하는 서비스의 내용을 변경할 수 있으며, 변경 시 사전에 공지합니다.',
  },
  {
    title: '제5조 (계약의 성립)',
    body: '서비스 이용계약은 이용자가 회사가 정한 절차에 따라 이용신청을 하고, 회사가 이를 승낙함으로써 성립합니다.',
  },
  {
    title: '제6조 (이용자의 의무)',
    body: '이용자는 서비스 이용 시 관련 법령, 본 약관의 규정, 이용안내 및 주의사항을 준수하여야 하며, 회사의 업무에 방해되는 행위를 하여서는 안 됩니다.',
  },
  {
    title: '제7조 (계약 해지)',
    body: '이용자가 이용계약을 해지하고자 할 경우에는 회사가 정한 절차에 따라 해지 신청을 하여야 하며, 회사는 관련 법령이 정하는 바에 따라 이를 처리합니다.',
  },
] as const;

const PRIVACY_SECTIONS = [
  {
    title: '1. 개인정보의 수집 및 이용 목적',
    body: '(주)엠몬스타(이하 "회사")는 다음의 목적을 위하여 개인정보를 처리합니다.\n- 서비스 상담 및 견적 요청 응대\n- 서비스 제공에 관한 계약 이행\n- 고객 문의사항 처리 및 공지사항 전달',
  },
  {
    title: '2. 수집하는 개인정보의 항목',
    body: '회사는 견적 요청 및 문의 접수 시 다음과 같은 개인정보를 수집합니다.\n- 필수항목: 담당자명, 연락처, 이메일\n- 선택항목: 회사명, 쇼핑몰 형태, 문의 내용',
  },
  {
    title: '3. 개인정보의 보유 및 이용 기간',
    body: '회사는 개인정보 수집 및 이용 목적이 달성된 후에는 해당 정보를 지체 없이 파기합니다. 단, 관련 법령에 따라 보존할 필요가 있는 경우 해당 법령에서 정한 기간 동안 보관합니다.\n- 계약 또는 청약철회 등에 관한 기록: 5년\n- 소비자의 불만 또는 분쟁처리에 관한 기록: 3년',
  },
  {
    title: '4. 개인정보의 제3자 제공',
    body: '회사는 이용자의 개인정보를 원칙적으로 외부에 제공하지 않습니다. 다만, 이용자가 사전에 동의한 경우 또는 법령의 규정에 의한 경우는 예외로 합니다.',
  },
  {
    title: '5. 개인정보의 파기 절차 및 방법',
    body: '회사는 개인정보 보유기간의 경과, 처리목적 달성 등 개인정보가 불필요하게 되었을 때에는 지체 없이 해당 개인정보를 파기합니다. 전자적 파일 형태의 정보는 복구할 수 없는 기술적 방법을 사용하여 삭제합니다.',
  },
  {
    title: '6. 정보주체의 권리·의무 및 행사 방법',
    body: '이용자는 회사에 대해 언제든지 개인정보 열람, 정정, 삭제, 처리정지 요구 등의 권리를 행사할 수 있습니다. 권리 행사는 이메일(mmonstar@mmonstar.co.kr)을 통해 하실 수 있으며, 회사는 이에 대해 지체 없이 조치하겠습니다.',
  },
  {
    title: '7. 개인정보 보호책임자',
    body: '회사는 개인정보 처리에 관한 업무를 총괄해서 책임지고, 개인정보 처리와 관련한 정보주체의 불만처리 및 피해구제 등을 위하여 개인정보 보호책임자를 지정하고 있습니다.\n- 개인정보 보호책임자: (주)엠몬스타\n- 연락처: mmonstar@mmonstar.co.kr',
  },
] as const;

export default async function PolicyPage({ searchParams }: PolicyProps) {
  const { type } = await searchParams;
  const isPrivacy = type === '3';
  const sections = isPrivacy ? PRIVACY_SECTIONS : TERMS_SECTIONS;

  return (
    <div className="py-20 sm:py-24">
      <div className="mx-auto max-w-[840px] px-5">
        <FadeIn>
          <h1 className="mb-10 text-center text-3xl font-bold">
            약관 및 정책
          </h1>

          {/* Tabs */}
          <div className="mb-12 flex justify-center gap-2">
            <Link
              href="/policy?type=1"
              className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-colors duration-[400ms] ${
                !isPrivacy
                  ? 'bg-[#101010] text-white'
                  : 'border border-[#eeeeee] text-[#4a4a4a] hover:border-[#101010] hover:text-[#101010]'
              }`}
            >
              이용약관
            </Link>
            <Link
              href="/policy?type=3"
              className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-colors duration-[400ms] ${
                isPrivacy
                  ? 'bg-[#101010] text-white'
                  : 'border border-[#eeeeee] text-[#4a4a4a] hover:border-[#101010] hover:text-[#101010]'
              }`}
            >
              개인정보처리방침
            </Link>
          </div>
        </FadeIn>

        <FadeIn>
          <article className="rounded-[24px] border border-[#eeeeee] p-7 sm:p-10">
            <h3 className="mb-8 text-xl font-bold">
              {isPrivacy ? '개인정보처리방침' : '이용약관'}
            </h3>
            <div className="flex flex-col gap-8">
              {sections.map((section) => (
                <section key={section.title}>
                  <h4 className="mb-2 text-base font-bold">{section.title}</h4>
                  <p className="whitespace-pre-line text-sm leading-relaxed text-[#4a4a4a]">
                    {section.body}
                  </p>
                </section>
              ))}
            </div>
            <p className="mt-10 text-xs text-[#999]">
              본 {isPrivacy ? '개인정보처리방침' : '약관'}은 2024년 1월 1일부터
              적용됩니다.
            </p>
          </article>
        </FadeIn>
      </div>
    </div>
  );
}
