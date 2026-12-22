import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQ_ITEMS = [
  {
    question: '상속세와 증여세 신고 기한은 언제까지인가요?',
    answer:
      '상속세는 상속개시일(사망일)이 속하는 달의 말일부터 6개월 이내에 신고·납부해야 하며, 피상속인 또는 상속인 전원이 비거주자인 경우 9개월 이내입니다. 증여세는 증여일이 속하는 달의 말일부터 3개월 이내에 신고하는 것이 원칙입니다. 기한 내 신고해야 신고세액공제 혜택을 적용받을 수 있습니다.',
  },
  {
    question: '사전 증여와 상속 중 어떤 방식이 더 유리한가요?',
    answer:
      '보유 자산의 종류(부동산·금융자산·비상장주식), 향후 가치 상승 가능성, 상속인의 소득 수준과 10년 내 합산 여부에 따라 결과가 크게 달라집니다. 단순히 증여를 앞당기는 것이 항상 유리하지 않으므로, 예상 상속세와 증여세를 동시에 비교하는 사전 시뮬레이션을 통해 결정하는 것이 안전합니다.',
  },
  {
    question: '첫 상담을 받을 때 어떤 자료를 준비해야 하나요?',
    answer:
      '정확한 서류가 모두 준비되지 않은 상태에서도 상담이 가능합니다. 다만 보유하신 부동산 목록(주소지), 예금·주식 등 금융자산 대략 규모, 가족 관계 및 최근 10년 이내 증여 이력, 법인이 있는 경우 최근 결산 재무제표 등을 간단히 정리해 오시면 훨씬 구체적인 방향을 안내해 드릴 수 있습니다.',
  },
  {
    question: '신고 이후에 세무조사가 나오면 함께 대응해 주시나요?',
    answer:
      '네, 가능합니다. 상속세 신고 건은 일정 금액 이상의 경우 세무조사가 수반되는 사례가 많습니다. 신고 단계부터 조사에 대비한 증빙 자료를 체계적으로 정비하며, 추후 세무조사 통지 또는 자금출처 소명 요청 시 전담 회계사가 직접 대리하여 대응합니다.',
  },
  {
    question: '비상장주식이나 가족법인이 포함된 복잡한 승계도 가능한가요?',
    answer:
      '비상장주식은 평가 시점과 순손익·순자산 가치에 따라 세액 차이가 크게 발생합니다. 상증세법상 평가와 더불어 가업상속공제, 가업승계 증여세 과세특례, 주식 이동 및 가족법인 구조 정비까지 통합적으로 검토하여 안정적인 승계 전략을 제시합니다.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      className="bg-[#F6F8FB] border-b border-slate-200/80 py-20 md:py-28 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-4">
            <p className="text-sm font-semibold text-[#0284C7] mb-3">
              자주 묻는 질문
            </p>
            <h2
              className="font-semibold tracking-tight text-[#0B1F3A] text-balance leading-[1.28] mb-4"
              style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.25rem)' }}
            >
              상속·증여 상담 전
              <br />
              가장 많이 궁금해하시는 내용
            </h2>
            <p className="text-sm md:text-[15px] text-slate-600 leading-[1.7]">
              개별 가족 상황과 자산 구성에 따라 세법 적용은 달라질 수 있습니다. 구체적인 세액과 전략은 1:1 상담을 통해 정확히 안내해 드립니다.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="border-t border-slate-300 divide-y divide-slate-200">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                const panelId = `faq-panel-${idx}`;
                const triggerId = `faq-trigger-${idx}`;
                return (
                  <div key={item.question} className="bg-transparent">
                    <h3 className="m-0">
                      <button
                        id={triggerId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => handleToggle(idx)}
                        className="w-full py-6 flex items-center justify-between gap-6 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7] rounded-sm"
                      >
                        <span className="text-base md:text-[17px] font-semibold text-[#0B1F3A] group-hover:text-[#0284C7] transition-colors leading-snug">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-[#0284C7] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          strokeWidth={1.75}
                        />
                      </button>
                    </h3>
                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        className="pb-6 pr-8 text-[15px] text-slate-600 leading-[1.78]"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
