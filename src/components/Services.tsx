import { ArrowUpRight } from 'lucide-react';
import ResilientImage from './ResilientImage';
import inheritanceTaxImage from '../assets/images/service_inheritance_tax_1797944873721.jpg';
import giftSuccessionImage from '../assets/images/service_gift_succession_1797944873622.jpg';
import taxAuditAdvisoryImage from '../assets/images/service_tax_audit_advisory_1797944872776.jpg';

export type ServiceName =
  | '상속세 신고 및 절세 자문'
  | '증여세 및 가업승계 컨설팅'
  | '세무조사 대응 및 자산관리 자문'
  | '비상장주식 평가 및 세무조정';

interface ServicesProps {
  onSelectService: (service: ServiceName) => void;
}

interface ServiceItem {
  index: string;
  title: ServiceName;
  subtitle: string;
  image: string;
  imageAlt: string;
  description: string;
  deliverables: string[];
}

const CORE_SERVICES: ServiceItem[] = [
  {
    index: '01',
    title: '상속세 신고 및 절세 자문',
    subtitle: 'Inheritance Tax Advisory',
    image: inheritanceTaxImage,
    imageAlt: '상속세 검토를 위해 네이비 가죽 서류철과 만년필, 안경이 정돈된 회계법인 상담 테이블',
    description:
      '상속 재산의 정확한 평가부터 각종 공제 적용, 사전 절세 전략 수립, 납부 계획 안내까지 전 과정을 빈틈없이 지원합니다.',
    deliverables: [
      '부동산·금융·비상장주식 상속 재산 평가',
      '사전증여 합산 및 공제 요건 정밀 검토',
      '연부연납·물납 검토 및 사후 리스크 점검',
    ],
  },
  {
    index: '02',
    title: '증여세 및 가업승계 컨설팅',
    subtitle: 'Gift Tax & Succession',
    image: giftSuccessionImage,
    imageAlt: '도심이 보이는 현대적 회의실에서 진행되는 증여 및 가업승계 자문 미팅',
    description:
      '10년 단위 증여 플랜과 세대생략 증여 비교 분석, 가업승계 증여세 과세특례 및 가업상속공제 요건 정비를 체계적으로 설계합니다.',
    deliverables: [
      '자산 유형별 사전 증여 시뮬레이션',
      '가업승계 특례·지분 이전 구조 설계',
      '자녀·배우자 간 증여세 신고 및 계약 검토',
    ],
  },
  {
    index: '03',
    title: '세무조사 대응 및 자산관리 자문',
    subtitle: 'Tax Audit & Wealth Advisory',
    image: taxAuditAdvisoryImage,
    imageAlt: '네이비 서가와 데스크가 갖춰진 프라이빗 자문실에서 서류를 검토하는 회계사',
    description:
      '상속·증여 신고 이후 발생할 수 있는 세무조사와 자금출처 소명에 전문적으로 대응하며, 개인·법인의 지속적인 세무 건강을 관리합니다.',
    deliverables: [
      '상속·증여세 세무조사 수임 및 소명 대리',
      '부동산 취득·차입금 자금출처 분석 지원',
      '가족법인·보유자산 세무 리스크 사전 진단',
    ],
  },
];

const ADDITIONAL_PRACTICES = [
  {
    title: '비상장주식 평가',
    description:
      '상증세법상 보충적 평가 방법 및 현금흐름할인법(DCF)을 적용해 주식 이전·증여·합병 시 적정 가치를 산정합니다.',
  },
  {
    title: '부동산·양도소득세 자문',
    description:
      '다주택·상가·토지 보유 현황에 따른 양도·보유·임대 단계별 세부담을 비교하고 합리적인 처분 시기를 검토합니다.',
  },
  {
    title: '가업상속공제 사전 진단',
    description:
      '공제 대상 업종, 대표자 재직 요건, 사업용 자산 비율 등 복잡한 요건을 사전에 점검하고 사후관리 계획을 수립합니다.',
  },
  {
    title: '가족법인 설립 및 전환',
    description:
      '부동산·금융자산의 효율적 승계와 소득 분산을 위한 가족법인 설립 타당성과 주주 구성, 자금 조달 구조를 분석합니다.',
  },
  {
    title: '국외재산·해외 상속 검토',
    description:
      '해외 거주 상속인이나 국외 부동산·금융계좌가 포함된 사안의 이중과세 방지 및 신고 절차를 함께 검토합니다.',
  },
  {
    title: '기장 및 법인·소득세 세무조정',
    description:
      '안정적인 재무제표 작성, 월별 결산 리포트, 법인세 및 종합소득세 신고 대리를 통해 기업의 회계 신뢰도를 높입니다.',
  },
];

export default function Services({ onSelectService }: ServicesProps) {
  return (
    <section
      id="services"
      className="bg-[#F6F8FB] border-y border-slate-200/80 py-20 md:py-28 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0284C7] mb-3">
              주요 업무
            </p>
            <h2
              className="font-semibold tracking-tight text-[#0B1F3A] text-balance leading-[1.25]"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.375rem)' }}
            >
              상속과 증여를 중심으로 한
              <br />
              체계적인 회계·세무 자문
            </h2>
          </div>
          <p className="text-[15px] text-slate-600 max-w-sm leading-[1.68]">
            개인의 자산 이전부터 기업의 가업승계와 세무조사 대응까지, 사안의 특성에 맞춘 정밀한 해법을 제공합니다.
          </p>
        </div>

        {/* 3 core service cards side-by-side on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8 items-stretch">
          {CORE_SERVICES.map((service) => (
            <article
              key={service.index}
              className="group bg-white border border-slate-200 rounded-sm overflow-hidden flex flex-col transition-colors duration-200 hover:border-[#0284C7]/60"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 border-b border-slate-100">
                <ResilientImage
                  src={service.image}
                  alt={service.imageAlt}
                  fallbackTitle={service.title}
                  className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-7 flex flex-col flex-1">
                <div className="mb-2">
                  <span className="font-display text-xs font-semibold text-[#0284C7] tabular-nums">
                    {service.index}. {service.subtitle}
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-[#0B1F3A] leading-snug mb-3">
                  {service.title}
                </h3>

                <p className="text-[15px] text-slate-600 leading-[1.7] mb-6">
                  {service.description}
                </p>

                <ul className="border-t border-slate-100 pt-5 mb-7 space-y-2.5 text-sm text-slate-700">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className="w-2 h-[1.5px] bg-[#0284C7] shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex items-center justify-between w-full text-sm font-semibold text-[#0B1F3A] hover:text-[#0284C7] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0284C7] rounded-sm"
                  >
                    <span>상담 요청하기</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Additional Practice Areas — clean architectural hairline grid */}
        <div className="mt-20 pt-14 border-t border-slate-200">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-semibold text-[#0284C7] mb-2">
                연계 전문 업무
              </p>
              <h3 className="text-2xl font-semibold tracking-tight text-[#0B1F3A]">
                함께 지원하는 회계·세무 분야
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onSelectService('비상장주식 평가 및 세무조정')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] hover:text-[#0284C7] transition-colors w-fit whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0284C7] rounded-sm"
            >
              <span>세부 자문 문의하기</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
            {ADDITIONAL_PRACTICES.map((practice) => (
              <div
                key={practice.title}
                className="border-t border-slate-300/80 pt-5"
              >
                <h4 className="text-base font-semibold text-[#0B1F3A] mb-2">
                  {practice.title}
                </h4>
                <p className="text-sm text-slate-600 leading-[1.7]">
                  {practice.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
