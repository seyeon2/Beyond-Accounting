import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import type { ServiceName } from './Services';

interface ContactProps {
  selectedService: ServiceName | '일반 상담';
  onServiceChange: (service: ServiceName | '일반 상담') => void;
}

interface FormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

const CONTACT_EMAIL = 'contact@beyondaccounting.co.kr';
const CONTACT_PHONE = '02-6480-2410';
const CONTACT_ADDRESS = '서울특별시 영등포구 여의대로 108, 파크원 타워1 24층';

const SERVICE_OPTIONS: Array<ServiceName | '일반 상담'> = [
  '상속세 신고 및 절세 자문',
  '증여세 및 가업승계 컨설팅',
  '세무조사 대응 및 자산관리 자문',
  '비상장주식 평가 및 세무조정',
  '일반 상담',
];

export default function Contact({
  selectedService,
  onServiceChange,
}: ContactProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    company: '',
    email: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<{
    name: string;
    email: string;
    service: ServiceName | '일반 상담';
  } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!copiedEmail) return;
    const timer = window.setTimeout(() => setCopiedEmail(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copiedEmail]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
    } catch {
      setCopiedEmail(true);
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) {
      next.name = '성함 또는 담당자명을 입력해 주세요.';
    }
    const emailValue = form.email.trim();
    if (!emailValue) {
      next.email = '회신 받으실 이메일 주소를 입력해 주세요.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
      next.email = '올바른 이메일 형식인지 확인해 주세요.';
    }
    if (form.phone.trim() && !/^[0-9\-+\s()]{8,20}$/.test(form.phone.trim())) {
      next.phone = '올바른 전화번호 형식으로 입력해 주세요.';
    }
    if (form.message.trim().length < 5) {
      next.message = '문의 내용을 5자 이상 작성해 주세요.';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedRecord({
      name: form.name.trim(),
      email: form.email.trim(),
      service: selectedService,
    });
    setForm({
      name: '',
      company: '',
      email: '',
      phone: '',
      message: '',
    });
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setErrors({});
  };

  return (
    <section id="contact" className="bg-white py-20 md:py-28 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Contact Details */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#0284C7] mb-3">
              연락처
            </p>
            <h2
              className="font-semibold tracking-tight text-[#0B1F3A] text-balance leading-[1.25] mb-5"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.375rem)' }}
            >
              믿고 맡길 수 있는 상담을
              <br />
              지금 시작해 보세요
            </h2>
            <p className="text-[15px] text-slate-600 leading-[1.7] mb-10">
              문의 내용을 남겨 주시면 영업일 기준 24시간 이내에 담당 파트너가 검토 후 연락드립니다.
            </p>

            <div className="border-t border-slate-200 divide-y divide-slate-200">
              <div className="py-5 flex items-start gap-4">
                <MapPin
                  className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5"
                  strokeWidth={1.75}
                />
                <div>
                  <p className="text-xs font-medium text-slate-500 mb-1">
                    주소
                  </p>
                  <p className="text-[15px] font-medium text-slate-900 leading-relaxed">
                    {CONTACT_ADDRESS}
                  </p>
                </div>
              </div>

              <div className="py-5 flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 min-w-0">
                  <Mail
                    className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5"
                    strokeWidth={1.75}
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500 mb-1">
                      이메일
                    </p>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="text-[15px] font-medium text-slate-900 hover:text-[#0284C7] transition-colors break-all"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="이메일 주소 복사"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-[#0B1F3A] border border-slate-200 rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0284C7]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#0284C7]" />
                      <span>복사됨</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>복사</span>
                    </>
                  )}
                </button>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Phone
                  className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5"
                  strokeWidth={1.75}
                />
                <div>
                  <p className="text-xs font-medium text-slate-500 mb-1">
                    전화번호
                  </p>
                  <a
                    href="tel:0264802410"
                    className="text-[15px] font-medium text-slate-900 hover:text-[#0284C7] transition-colors tabular-nums"
                  >
                    {CONTACT_PHONE}
                  </a>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Clock
                  className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5"
                  strokeWidth={1.75}
                />
                <div>
                  <p className="text-xs font-medium text-slate-500 mb-1">
                    상담 시간
                  </p>
                  <p className="text-[15px] font-medium text-slate-900 tabular-nums">
                    평일 09:00 – 18:00
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    주말 및 공휴일은 사전 예약 상담으로 운영됩니다.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Simple Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#F6F8FB] border border-slate-200 rounded-sm p-7 md:p-10">
              {submittedRecord ? (
                <div className="py-8 flex flex-col items-start">
                  <div className="w-12 h-12 rounded-sm bg-[#0B1F3A] flex items-center justify-center mb-5">
                    <CheckCircle2 className="w-6 h-6 text-[#38BDF8]" />
                  </div>
                  <h3 className="text-2xl font-semibold text-[#0B1F3A] mb-3">
                    문의가 정상적으로 접수되었습니다
                  </h3>
                  <p className="text-[15px] text-slate-600 leading-[1.7] mb-6 max-w-lg">
                    <strong className="font-semibold text-slate-900">
                      {submittedRecord.name}
                    </strong>
                    님, Beyond Accounting에 문의해 주셔서 감사합니다. 선택하신{' '}
                    <strong className="font-semibold text-slate-900">
                      {submittedRecord.service}
                    </strong>{' '}
                    상담 요청을 확인했으며, 기재해 주신 이메일(
                    <span className="font-medium text-slate-900">
                      {submittedRecord.email}
                    </span>
                    )로 영업일 기준 24시간 이내에 회신드리겠습니다.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#0B1F3A] bg-white border border-slate-300 hover:border-[#0B1F3A] rounded-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
                  >
                    추가 문의 작성하기
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="mb-2">
                    <h3 className="text-xl font-semibold text-[#0B1F3A] mb-1">
                      간단한 문의 양식
                    </h3>
                    <p className="text-sm text-slate-500">
                      필수 항목(*)을 입력해 주시면 빠르게 안내해 드립니다.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        성함 <span className="text-[#0284C7]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) {
                            setErrors((prev) => ({ ...prev, name: undefined }));
                          }
                        }}
                        placeholder="홍길동"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className={`w-full px-4 py-3 text-sm bg-white border rounded-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[#0284C7]/30 ${
                          errors.name
                            ? 'border-rose-600 focus:border-rose-600'
                            : 'border-slate-300 focus:border-[#0284C7]'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-700"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        회사명
                      </label>
                      <input
                        id="contact-company"
                        name="company"
                        type="text"
                        value={form.company}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, company: e.target.value }))
                        }
                        placeholder="소속 기업 또는 단체명"
                        className="w-full px-4 py-3 text-sm bg-white border border-slate-300 rounded-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/30"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        이메일 <span className="text-[#0284C7]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) {
                            setErrors((prev) => ({ ...prev, email: undefined }));
                          }
                        }}
                        placeholder="name@company.co.kr"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className={`w-full px-4 py-3 text-sm bg-white border rounded-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[#0284C7]/30 ${
                          errors.email
                            ? 'border-rose-600 focus:border-rose-600'
                            : 'border-slate-300 focus:border-[#0284C7]'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-700"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        전화번호
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, phone: e.target.value }));
                          if (errors.phone) {
                            setErrors((prev) => ({ ...prev, phone: undefined }));
                          }
                        }}
                        placeholder="010-0000-0000"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                        className={`w-full px-4 py-3 text-sm bg-white border rounded-sm text-slate-900 placeholder:text-slate-400 transition-colors tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0284C7]/30 ${
                          errors.phone
                            ? 'border-rose-600 focus:border-rose-600'
                            : 'border-slate-300 focus:border-[#0284C7]'
                        }`}
                      />
                      {errors.phone && (
                        <p
                          id="contact-phone-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-700"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      관심 분야
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={selectedService}
                      onChange={(e) =>
                        onServiceChange(e.target.value as ServiceName | '일반 상담')
                      }
                      className="w-full px-4 py-3 text-sm bg-white border border-slate-300 rounded-sm text-slate-900 transition-colors focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/30"
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      문의 내용 <span className="text-[#0284C7]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) {
                          setErrors((prev) => ({ ...prev, message: undefined }));
                        }
                      }}
                      placeholder="보유 자산 유형(부동산·예금·비상장주식 등), 예정 시기, 신고 기한 등을 간단히 남겨 주세요."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className={`w-full px-4 py-3 text-sm bg-white border rounded-sm text-slate-900 placeholder:text-slate-400 resize-y transition-colors focus:outline-none focus:ring-2 focus:ring-[#0284C7]/30 ${
                        errors.message
                          ? 'border-rose-600 focus:border-rose-600'
                          : 'border-slate-300 focus:border-[#0284C7]'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-700"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <p className="text-xs text-slate-500 leading-relaxed">
                      입력하신 정보는 상담 회신 목적으로만 안전하게 이용됩니다.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#132E52] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
                    >
                      <Send className="w-4 h-4 text-[#38BDF8]" />
                      <span>문의 접수하기</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
