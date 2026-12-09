import { useState } from 'react';
import { Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

interface ContactSectionProps {
  prefilledSubject: string;
}

type CopyField = 'email' | 'phone' | 'location' | null;

export function ContactSection({ prefilledSubject }: ContactSectionProps) {
  const [copiedField, setCopiedField] = useState<CopyField>(null);

  const handleCopy = async (field: Exclude<CopyField, null>, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2400);
    } catch {
      // Fallback textarea copy for restricted iframe contexts
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopiedField(field);
        window.setTimeout(() => {
          setCopiedField((current) => (current === field ? null : current));
        }, 2400);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 md:py-32 border-t border-white/[0.08] bg-[#0B0D12]"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#D4AF37] mb-4">
            Direct Inquiries &amp; Executive Hiring
          </p>
          <h2
            className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#F8F7F4] leading-[1.12] mb-4"
            style={{ textWrap: 'balance' }}
          >
            Initiate a Conversation
          </h2>
          <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
            Available for full-time remote operations, senior escalation management, and global
            customer experience leadership across US, EMEA, and APAC time zones.
          </p>
          {prefilledSubject && (
            <p className="mt-4 text-sm text-[#D4AF37]">
              {prefilledSubject} — reach out via{' '}
              <a
                href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(prefilledSubject)}`}
                className="underline underline-offset-4 hover:text-[#e0be4c]"
              >
                {CONTACT_INFO.email}
              </a>
              .
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {/* Email Card */}
          <div className="bg-[#141821]/85 border border-white/[0.08] rounded-lg p-6 flex items-center justify-between gap-4 hover:border-[#D4AF37]/35 transition-colors">
            <div className="flex items-start gap-4 min-w-0">
              <div className="w-10 h-10 rounded-md bg-[#0B0D12] border border-white/[0.08] flex items-center justify-center text-[#D4AF37] shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#9CA3AF] mb-1">
                  Email
                </p>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="text-sm sm:text-base font-medium text-[#F8F7F4] hover:text-[#D4AF37] transition-colors break-all"
                >
                  {CONTACT_INFO.email}
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleCopy('email', CONTACT_INFO.email)}
              aria-label="Copy email address"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md border border-white/[0.1] bg-[#0B0D12]/80 text-[#F8F7F4] hover:border-[#D4AF37]/60 hover:text-[#D4AF37] transition-colors shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              {copiedField === 'email' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span className="text-[#D4AF37]">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Phone Card */}
          <div className="bg-[#141821]/85 border border-white/[0.08] rounded-lg p-6 flex items-center justify-between gap-4 hover:border-[#D4AF37]/35 transition-colors">
            <div className="flex items-start gap-4 min-w-0">
              <div className="w-10 h-10 rounded-md bg-[#0B0D12] border border-white/[0.08] flex items-center justify-center text-[#D4AF37] shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#9CA3AF] mb-1">
                  Phone
                </p>
                <a
                  href="tel:+639912191510"
                  className="text-sm sm:text-base font-medium text-[#F8F7F4] hover:text-[#D4AF37] transition-colors tabular-nums"
                >
                  {CONTACT_INFO.phone}
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleCopy('phone', CONTACT_INFO.phone)}
              aria-label="Copy phone number"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md border border-white/[0.1] bg-[#0B0D12]/80 text-[#F8F7F4] hover:border-[#D4AF37]/60 hover:text-[#D4AF37] transition-colors shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              {copiedField === 'phone' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span className="text-[#D4AF37]">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Location Card */}
          <div className="bg-[#141821]/85 border border-white/[0.08] rounded-lg p-6 flex items-start justify-between gap-4 hover:border-[#D4AF37]/35 transition-colors">
            <div className="flex items-start gap-4 min-w-0">
              <div className="w-10 h-10 rounded-md bg-[#0B0D12] border border-white/[0.08] flex items-center justify-center text-[#D4AF37] shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#9CA3AF] mb-1">
                  Location &amp; Shift Availability
                </p>
                <p className="text-sm sm:text-[15px] font-medium text-[#F8F7F4] leading-relaxed">
                  {CONTACT_INFO.location}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleCopy('location', CONTACT_INFO.location)}
              aria-label="Copy location"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md border border-white/[0.1] bg-[#0B0D12]/80 text-[#F8F7F4] hover:border-[#D4AF37]/60 hover:text-[#D4AF37] transition-colors shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              {copiedField === 'location' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span className="text-[#D4AF37]">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
