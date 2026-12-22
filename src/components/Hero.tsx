import { ArrowDownRight, ArrowRight } from 'lucide-react';
import ResilientImage from './ResilientImage';
import heroImage from '../assets/images/hero_seoul_finance_1797944406196.jpg';

interface HeroProps {
  onNavigateContact: () => void;
}

const HERO_IMAGE = heroImage;

export default function Hero({ onNavigateContact }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] lg:min-h-[820px] flex flex-col justify-between bg-[#0B1F3A] text-white overflow-hidden"
    >
      {/* Background Photography with Deep Navy Measured Scrim */}
      <div className="absolute inset-0">
        <ResilientImage
          src={HERO_IMAGE}
          alt="서울 금융지구가 내려다보이는 Beyond Accounting 상담 라운지"
          loading="eager"
          fallbackTitle="Beyond Accounting"
          className="w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#071527]/94 via-[#0B1F3A]/82 to-[#0B1F3A]/48"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#071527]/85 via-transparent to-[#071527]/45"
        />
      </div>

      {/* Top spacer matching fixed header height */}
      <div className="h-20" aria-hidden="true" />

      {/* Main Hero Copy */}
      <div className="relative z-10 max-w-6xl w-full mx-auto px-6 md:px-10 py-16 md:py-24">
        <div className="max-w-3xl">
          <p className="text-sm font-medium tracking-wide text-sky-300 mb-5 flex flex-wrap items-center gap-2.5">
            <span>회계법인</span>
            <span aria-hidden="true" className="text-sky-300/60">
              ·
            </span>
            <span>상속 · 증여 · 가업승계 전문</span>
          </p>

          <h1
            className="font-display font-semibold tracking-tight text-white text-balance leading-[1.12] mb-7"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4.25rem)' }}
          >
            Beyond Accounting
          </h1>

          <p
            className="font-medium text-slate-100 leading-[1.5] tracking-[-0.01em] text-balance max-w-2xl mb-5"
            style={{ fontSize: 'clamp(1.25rem, 2.2vw, 1.75rem)' }}
          >
            정확한 숫자, 명확한 판단.
            <br />
            당신의 비즈니스에 확신을 더합니다.
          </p>

          <p className="text-base md:text-[17px] text-slate-300 leading-[1.7] max-w-xl mb-10">
            복잡한 상속·증여 세무부터 가업승계, 재산 평가, 세무조사 대응까지 세법의 원칙과 정밀한 분석으로 소중한 자산과 기업의 가치를 지킵니다.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={onNavigateContact}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm md:text-base font-semibold text-[#0B1F3A] bg-[#38BDF8] hover:bg-[#7DD3FC] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
            >
              <span>문의하기</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href="#services"
              className="inline-flex items-center gap-1.5 py-2 text-sm md:text-base font-medium text-slate-200 hover:text-sky-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300 rounded-sm"
            >
              <span>주요 업무 보기</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Clean Bottom Institutional Anchor Strip (no founding year) */}
      <div className="relative z-10 border-t border-white/15 bg-[#071527]/55 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs md:text-sm text-slate-200">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-medium text-white">상속세 · 증여세 · 가업승계</span>
            <span aria-hidden="true" className="text-sky-300/60">
              ·
            </span>
            <span>공인회계사 · 세무사 1:1 직접 수행</span>
            <span aria-hidden="true" className="text-sky-300/60">
              ·
            </span>
            <span>철저한 비밀 보장 상담</span>
          </div>
          <div className="text-sky-200/90 tabular-nums">
            02-6480-2410
          </div>
        </div>
      </div>
    </section>
  );
}
