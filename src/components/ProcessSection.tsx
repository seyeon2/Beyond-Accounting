import { ArrowRight } from 'lucide-react';

interface ProcessSectionProps {
  onNavigateContact: () => void;
}

const PROCESS_STEPS = [
  {
    step: '01',
    title: '기초 상담 및 현황 파악',
    description:
      '상속 개시일 또는 증여 예정 시점, 가족 구성, 주요 보유 자산 유형과 법정 신고 기한을 확인하여 핵심 쟁점을 정리합니다.',
  },
  {
    step: '02',
    title: '자산 평가 및 세액 시뮬레이션',
    description:
      '부동산 감정평가 실익, 비상장주식 가치 산정, 공제 적용 여부를 비교 분석해 합법적이고 합리적인 최적안을 도출합니다.',
  },
  {
    step: '03',
    title: '신고서 작성 및 교차 검증',
    description:
      '전담 회계사가 세무 신고서와 증빙 자료를 정비하고, 내부 파트너 교차 검토를 거쳐 누락이나 과다 신고 가능성을 점검합니다.',
  },
  {
    step: '04',
    title: '신고 완료 및 사후 관리',
    description:
      '분할납부·연부연납 등 납부 일정을 안내하며, 추후 세무조사나 자금출처 소명이 필요한 경우까지 책임지고 동행합니다.',
  },
];

const TAX_DEADLINES = [
  {
    category: '상속세 신고 기한',
    term: '상속개시일이 속하는 달의 말일부터 6개월 이내',
    note: '피상속인 또는 상속인 전원이 비거주자인 경우 9개월 이내',
  },
  {
    category: '증여세 신고 기한',
    term: '증여일이 속하는 달의 말일부터 3개월 이내',
    note: '기한 내 성실 신고 시 세액공제 및 가산세 예방 가능',
  },
  {
    category: '사전 상담 권장 시점',
    term: '자산 이전·처분 또는 계약 체결 전 검토 권장',
    note: '사전 설계를 통해 세액 비교와 증빙 확보 여유 확보',
  },
];

export default function ProcessSection({
  onNavigateContact,
}: ProcessSectionProps) {
  return (
    <section
      id="process"
      className="bg-white border-b border-slate-200/80 py-20 md:py-28 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0284C7] mb-3">
              진행 절차
            </p>
            <h2
              className="font-semibold tracking-tight text-[#0B1F3A] text-balance leading-[1.25]"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.375rem)' }}
            >
              처음부터 사후 관리까지
              <br />
              투명하게 이어지는 4단계 절차
            </h2>
          </div>
          <button
            type="button"
            onClick={onNavigateContact}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] hover:text-[#0284C7] transition-colors w-fit whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0284C7] rounded-sm"
          >
            <span>사전 상담 예약하기</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 4-Step Architectural Process Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="border-t-2 border-[#0B1F3A] pt-6 flex flex-col"
            >
              <span className="font-display text-2xl font-semibold text-[#0284C7] tabular-nums mb-3">
                {item.step}
              </span>
              <h3 className="text-lg font-semibold text-[#0B1F3A] mb-2.5 leading-snug">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600 leading-[1.72]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Statutory Filing Deadline Quick Reference */}
        <div className="mt-16 bg-[#F6F8FB] border border-slate-200 rounded-sm p-7 md:p-9">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-5 mb-6 border-b border-slate-200">
            <h3 className="text-base md:text-lg font-semibold text-[#0B1F3A]">
              꼭 확인해야 할 상속·증여 법정 신고 기한
            </h3>
            <p className="text-xs text-slate-500">
              기한 경과 시 가산세가 부과될 수 있으므로 사전 점검을 권장합니다.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 md:gap-8">
            {TAX_DEADLINES.map((item, idx) => (
              <div
                key={item.category}
                className={`${
                  idx > 0 ? 'md:border-l md:border-slate-200 md:pl-8' : ''
                }`}
              >
                <p className="text-xs font-semibold text-[#0284C7] mb-1.5">
                  {item.category}
                </p>
                <p className="text-[15px] font-semibold text-[#0B1F3A] leading-snug mb-1.5">
                  {item.term}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
