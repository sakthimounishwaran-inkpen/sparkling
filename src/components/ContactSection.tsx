import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import type {
  InquiryPayload,
  InquiryReceipt,
  InquiryVertical,
  TalentProfile,
} from '../types/agency';

const VERTICAL_OPTIONS: InquiryVertical[] = [
  'Talent Management',
  'Film Production',
  'Events',
  'Music Videos',
  'Brand Collaborations',
];

interface ContactSectionProps {
  talents: TalentProfile[];
  prefillVertical: InquiryVertical;
  prefillTalentId: string;
  onSubmitInquiry: (payload: InquiryPayload) => Promise<InquiryReceipt>;
}

export function ContactSection({
  talents,
  prefillVertical,
  prefillTalentId,
  onSubmitInquiry,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [vertical, setVertical] = useState<InquiryVertical>(prefillVertical);
  const [talentId, setTalentId] = useState<string>(prefillTalentId);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<InquiryReceipt | null>(null);

  useEffect(() => {
    setVertical(prefillVertical);
  }, [prefillVertical]);

  useEffect(() => {
    setTalentId(prefillTalentId);
  }, [prefillTalentId]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSubmitting(true);

    try {
      const result = await onSubmitInquiry({
        name,
        email,
        organization,
        vertical,
        talentId: talentId || undefined,
        message,
      });
      setReceipt(result);
      setName('');
      setEmail('');
      setOrganization('');
      setMessage('');
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to submit brief. Please verify your entries.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#FAF0E8] border-t border-[#141210]/10 py-20 md:py-28 scroll-mt-20"
    >
      <div className="max-w-[1220px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
        {/* Editorial contact info column */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <h2 className="font-display text-[36px] md:text-[48px] leading-[1.1] tracking-[0.03em] text-[#141210] uppercase">
              START A CONVERSATION
            </h2>
            <p className="mt-4 text-[15px] md:text-[16px] leading-[1.75] text-[#4C4640]">
              Whether you are casting a theatrical feature, structuring a pan-India brand
              endorsement, or staging a marquee cultural launch, our representation desks respond
              within one business day.
            </p>

            <dl className="mt-10 space-y-6 border-t border-[#141210]/12 pt-8 text-[14px]">
              <div>
                <dt className="font-display text-[17px] tracking-[0.04em] text-[#141210] uppercase">
                  Chennai Headquarters
                </dt>
                <dd className="mt-1 text-[#4C4640]">
                  Nungambakkam High Road, Chennai, Tamil Nadu 600034
                </dd>
              </div>
              <div>
                <dt className="font-display text-[17px] tracking-[0.04em] text-[#141210] uppercase">
                  Mumbai Representation Desk
                </dt>
                <dd className="mt-1 text-[#4C4640]">
                  Bandra West, Mumbai, Maharashtra 400050
                </dd>
              </div>
              <div>
                <dt className="font-display text-[17px] tracking-[0.04em] text-[#141210] uppercase">
                  Direct Desks
                </dt>
                <dd className="mt-1 text-[#4C4640]">
                  talent@theroute.in · partnerships@theroute.in
                </dd>
              </div>
            </dl>
          </div>

          <p className="mt-10 text-[13px] text-[#6E665F]">
            Submitted briefs are validated directly on our server and logged immediately into the
            live agency queue.
          </p>
        </div>

        {/* Partner brief form */}
        <div className="lg:col-span-7 bg-[#FFF6F1] border border-[#141210]/12 p-7 md:p-10">
          {receipt ? (
            <div className="h-full flex flex-col justify-center py-6">
              <div className="flex items-center gap-3 text-[#141210]">
                <CheckCircle2 className="w-6 h-6 text-[#B5720C] shrink-0" />
                <h3 className="font-display text-[30px] tracking-[0.03em] uppercase">
                  BRIEF RECEIVED
                </h3>
              </div>
              <p className="mt-4 text-[15px] leading-[1.7] text-[#4C4640]">
                Your inquiry under <strong className="text-[#141210]">{receipt.vertical}</strong>
                {receipt.talentName ? (
                  <>
                    {' '}
                    for <strong className="text-[#141210]">{receipt.talentName}</strong>
                  </>
                ) : null}{' '}
                has been logged with our representation desk and synced across active sessions.
              </p>

              <dl className="mt-6 pt-5 border-t border-[#141210]/12 grid grid-cols-2 gap-4 text-[13px]">
                <div>
                  <dt className="text-[#6E665F]">Reference ID</dt>
                  <dd className="mt-1 font-mono text-[#141210] font-medium">
                    {receipt.referenceId}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#6E665F]">Timestamp</dt>
                  <dd className="mt-1 font-mono text-[#141210] tabular-nums">
                    {new Date(receipt.receivedAt).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </dd>
                </div>
              </dl>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => setReceipt(null)}
                  className="px-6 py-3 text-[14px] font-medium bg-[#141210] text-[#FFF6F1] hover:bg-[#2B2724] transition-colors cursor-pointer"
                >
                  Send Another Brief
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-[13px] font-medium text-[#141210]">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ananya Krishnan"
                    className="mt-1.5 w-full px-3.5 py-2.5 text-[14px] bg-[#FFFBF8] border border-[#141210]/20 text-[#141210] placeholder:text-[#8B8279] focus:outline-none focus:border-[#CD891D]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-[13px] font-medium text-[#141210]">
                    Work Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ananya@studio.com"
                    className="mt-1.5 w-full px-3.5 py-2.5 text-[14px] bg-[#FFFBF8] border border-[#141210]/20 text-[#141210] placeholder:text-[#8B8279] focus:outline-none focus:border-[#CD891D]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-org" className="block text-[13px] font-medium text-[#141210]">
                    Brand, Studio, or Agency
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    required
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Prism Pictures / Brand House"
                    className="mt-1.5 w-full px-3.5 py-2.5 text-[14px] bg-[#FFFBF8] border border-[#141210]/20 text-[#141210] placeholder:text-[#8B8279] focus:outline-none focus:border-[#CD891D]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-vertical" className="block text-[13px] font-medium text-[#141210]">
                    Vertical
                  </label>
                  <select
                    id="contact-vertical"
                    value={vertical}
                    onChange={(e) => setVertical(e.target.value as InquiryVertical)}
                    className="mt-1.5 w-full px-3.5 py-2.5 text-[14px] bg-[#FFFBF8] border border-[#141210]/20 text-[#141210] focus:outline-none focus:border-[#CD891D]"
                  >
                    {VERTICAL_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-talent" className="block text-[13px] font-medium text-[#141210]">
                  Specific Artist (Optional)
                </label>
                <select
                  id="contact-talent"
                  value={talentId}
                  onChange={(e) => setTalentId(e.target.value)}
                  className="mt-1.5 w-full px-3.5 py-2.5 text-[14px] bg-[#FFFBF8] border border-[#141210]/20 text-[#141210] focus:outline-none focus:border-[#CD891D]"
                >
                  <option value="">General Agency Inquiry</option>
                  {talents.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name} ({t.role})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-[13px] font-medium text-[#141210]">
                  Project Brief &amp; Timeline
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share campaign deliverables, shoot dates, market footprint, or production scope..."
                  className="mt-1.5 w-full px-3.5 py-2.5 text-[14px] bg-[#FFFBF8] border border-[#141210]/20 text-[#141210] placeholder:text-[#8B8279] focus:outline-none focus:border-[#CD891D] resize-y"
                />
              </div>

              {errorMessage && (
                <p role="alert" className="text-[13px] text-[#9E2B1C] font-medium">
                  {errorMessage}
                </p>
              )}

              <div className="pt-2 flex items-center justify-between gap-4">
                <span className="text-[12px] text-[#6E665F]">
                  Your email and brief stay private to our representation desk.
                </span>
                <button
                  type="submit"
                  disabled={submitting}
                  className="brush-cta font-display text-[19px] tracking-[0.08em] uppercase px-8 py-3 min-h-[48px] whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
                >
                  {submitting ? 'SENDING...' : 'SEND BRIEF'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
