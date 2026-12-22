import { useEffect, useState } from 'react';
import { Globe, Instagram, Linkedin, Youtube } from 'lucide-react';

const FOOTER_NAV = [
  { label: '홈', href: '#home' },
  { label: '회사 소개', href: '#about' },
  { label: '주요 업무', href: '#services' },
  { label: '진행 절차', href: '#process' },
  { label: '자주 묻는 질문', href: '#faq' },
  { label: '연락처', href: '#contact' },
];

const SOCIAL_CHANNELS = [
  {
    name: 'LinkedIn',
    handle: 'linkedin.com/company/beyond-accounting',
    icon: Linkedin,
  },
  {
    name: 'Instagram',
    handle: '@beyond.accounting',
    icon: Instagram,
  },
  {
    name: 'YouTube',
    handle: 'youtube.com/@BeyondAccountingKR',
    icon: Youtube,
  },
  {
    name: 'Blog',
    handle: 'blog.beyondaccounting.co.kr',
    icon: Globe,
  },
];

export default function Footer() {
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 2800);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const handleSocialClick = async (name: string, handle: string) => {
    try {
      await navigator.clipboard.writeText(handle);
      setNotice(`${name} 공식 채널(${handle}) 주소가 복사되었습니다.`);
    } catch {
      setNotice(`${name} 공식 채널: ${handle}`);
    }
  };

  return (
    <footer className="bg-[#0B1F3A] text-slate-300 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-14 md:py-16">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10 pb-12 border-b border-white/10">
          <div className="max-w-sm">
            <a
              href="#home"
              className="font-display text-xl font-semibold tracking-tight text-white inline-block mb-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300 rounded-sm"
            >
              Beyond Accounting
            </a>
            <p className="text-sm text-slate-300 leading-[1.7]">
              정확한 숫자, 명확한 판단.
              <br />
              당신의 비즈니스에 확신을 더합니다.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-10 sm:gap-16">
            <div>
              <p className="text-xs font-semibold text-sky-300 mb-4">바로가기</p>
              <nav aria-label="푸터 메뉴" className="flex flex-col gap-2.5 text-sm">
                {FOOTER_NAV.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="text-slate-300 hover:text-white transition-colors whitespace-nowrap w-fit focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300 rounded-sm"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            <div>
              <p className="text-xs font-semibold text-sky-300 mb-4">소셜 채널</p>
              <div className="flex items-center gap-3">
                {SOCIAL_CHANNELS.map(({ name, handle, icon: Icon }) => (
                  <button
                    key={name}
                    type="button"
                    aria-label={`${name} 공식 채널 주소 복사`}
                    title={`${name} · ${handle}`}
                    onClick={() => handleSocialClick(name, handle)}
                    className="w-10 h-10 flex items-center justify-center border border-white/15 rounded-sm text-slate-200 hover:text-[#0B1F3A] hover:bg-[#38BDF8] hover:border-[#38BDF8] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
                  >
                    <Icon className="w-4 h-4" strokeWidth={1.75} />
                  </button>
                ))}
              </div>
              {notice && (
                <p
                  role="status"
                  aria-live="polite"
                  className="mt-3 text-xs text-sky-200 leading-relaxed max-w-xs"
                >
                  {notice}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col gap-3 text-xs text-slate-400">
          <p className="text-slate-400/90 leading-relaxed">
            본 홈페이지의 세법 및 절차 안내는 일반적인 정보 제공을 목적으로 하며, 개별 사안에 대한 최종 세무 판단은 전담 전문가와의 상담을 통해 확정됩니다.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pt-2 border-t border-white/5">
            <p>© 2026 Beyond Accounting. All rights reserved.</p>
            <p className="tabular-nums">
              회계법인 Beyond Accounting · 서울특별시 영등포구 여의대로 108 · 02-6480-2410
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
