import ResilientImage from './ResilientImage';
import boardroomImage from '../assets/images/about_boardroom_trust_1797944408274.jpg';

const BOARDROOM_IMAGE = boardroomImage;

const CORE_VALUES = [
  {
    index: '01',
    title: '정확성',
    subtitle: 'Precision',
    description:
      '상속·증여 세무는 작은 해석 차이 하나로도 큰 세액 변동이 발생합니다. 최신 세법과 판례, 검증된 자료에 근거한 치밀한 검토로 오차를 줄입니다.',
  },
  {
    index: '02',
    title: '투명성',
    subtitle: 'Transparency',
    description:
      '복잡한 세액 산정 근거와 절세 방안의 리스크를 고객이 이해하기 쉬운 언어로 설명합니다. 납득할 수 있는 기준 아래 모든 의사결정을 함께 진행합니다.',
  },
  {
    index: '03',
    title: '신뢰와 보안',
    subtitle: 'Integrity',
    description:
      '가족 관계와 자산 내역은 가장 민감한 정보입니다. 엄격한 정보 보호와 책임 있는 사후 관리를 통해 세대를 넘어 믿고 맡길 수 있는 관계를 지킵니다.',
  },
];

const ADVISORY_STANDARDS = [
  {
    title: '1:1 전담',
    label: '책임 수행 원칙',
    detail: '초기 상담부터 신고서 작성·사후 관리까지 담당 전문가가 직접 책임집니다.',
  },
  {
    title: '교차 검증',
    label: '다중 검토 체계',
    detail: '재산 평가와 세법 적용의 타당성을 내부 파트너 검토를 거쳐 재확인합니다.',
  },
  {
    title: '맞춤 설계',
    label: '사전 시뮬레이션',
    detail: '단순 신고를 넘어 부동산·주식·현금 등 자산 구성별 세액 시나리오를 비교합니다.',
  },
  {
    title: '비밀 보장',
    label: '엄격한 보안 관리',
    detail: '의뢰인의 가족 관계 및 모든 재무·과세 자료를 비공개 원칙으로 보호합니다.',
  },
];

export default function About() {
  return (
    <section id="about" className="bg-white text-slate-900 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-20 md:py-28">
        {/* Top Asymmetric Split: Photo + Specialty & Mission (no founding year) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <div className="lg:col-span-6 flex">
            <div className="w-full overflow-hidden rounded-sm bg-slate-100 border border-slate-200/80 min-h-[300px]">
              <ResilientImage
                src={BOARDROOM_IMAGE}
                alt="자연광이 들어오는 Beyond Accounting 회의실과 정돈된 네이비 좌석"
                fallbackTitle="Beyond Accounting 회의실"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-semibold text-[#0284C7] mb-3">
              회사 소개
            </p>
            <h2
              className="font-semibold tracking-tight text-[#0B1F3A] text-balance leading-[1.25] mb-6"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.375rem)' }}
            >
              세대와 기업을 잇는
              <br />
              신뢰의 회계·세무 파트너
            </h2>

            <p className="text-base text-slate-600 leading-[1.75] mb-8">
              Beyond Accounting은 상속세와 증여세, 가업승계 등 고도의 전문성이 요구되는 자산 이전 세무를 중심으로 기업의 회계·세무 자문을 수행합니다. 변화하는 세법 환경 속에서 불확실성을 낮추고, 가족과 기업 모두가 안심할 수 있는 명확한 기준을 제시합니다.
            </p>

            {/* Primary Specialty & Mission separated by crisp architectural hairlines */}
            <div className="border-t border-slate-200 pt-6 grid grid-cols-1 sm:grid-cols-12 gap-6">
              <div className="sm:col-span-5">
                <p className="text-xs font-medium text-slate-500 mb-1.5">
                  주력 전문 분야
                </p>
                <p className="text-xl font-semibold text-[#0B1F3A] tracking-tight leading-snug">
                  상속 · 증여 · 가업승계
                </p>
                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                  재산 평가 및 세무조사 대응 연계 수행
                </p>
              </div>
              <div className="sm:col-span-7 sm:border-l sm:border-slate-200 sm:pl-6">
                <p className="text-xs font-medium text-slate-500 mb-1.5">
                  미션
                </p>
                <p className="text-sm md:text-[15px] text-slate-800 leading-[1.7] font-medium">
                  정확한 세법 해석과 정밀한 분석을 바탕으로, 소중한 자산과 기업의 가치가 다음 세대까지 온전히 이어지도록 돕습니다.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Core Values Section — clean top-hairline architectural columns */}
        <div id="values" className="mt-20 md:mt-24 pt-16 border-t border-slate-200 scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
            <div>
              <p className="text-sm font-semibold text-[#0284C7] mb-2">
                핵심 가치
              </p>
              <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-[#0B1F3A]">
                우리가 자문을 수행하는 세 가지 원칙
              </h3>
            </div>
            <p className="text-sm md:text-[15px] text-slate-600 max-w-md leading-[1.65]">
              모든 상속·증여 설계와 회계 자문은 아래 세 가지 원칙을 기준으로 일관되게 진행됩니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
            {CORE_VALUES.map((item) => (
              <div
                key={item.index}
                className="border-t-2 border-[#0B1F3A] pt-6 flex flex-col"
              >
                <div className="flex items-baseline gap-2.5 mb-3">
                  <span className="font-display text-sm font-semibold text-[#0284C7] tabular-nums">
                    {item.index}.
                  </span>
                  <h4 className="text-xl font-semibold text-[#0B1F3A]">
                    {item.title}
                  </h4>
                  <span className="text-xs font-medium text-slate-400">
                    {item.subtitle}
                  </span>
                </div>
                <p className="text-[15px] text-slate-600 leading-[1.72]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Truthful Operational Standards Strip (replaces fabricated metrics/year) */}
        <div className="mt-16 md:mt-20 bg-[#0B1F3A] rounded-sm px-8 py-10 md:px-12 md:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {ADVISORY_STANDARDS.map((item, idx) => (
              <div
                key={item.title}
                className={`${
                  idx > 0 ? 'lg:border-l lg:border-white/15 lg:pl-8' : ''
                }`}
              >
                <p className="text-2xl md:text-[26px] font-semibold text-[#38BDF8] tracking-tight mb-2">
                  {item.title}
                </p>
                <p className="text-sm font-semibold text-white mb-1.5">
                  {item.label}
                </p>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
