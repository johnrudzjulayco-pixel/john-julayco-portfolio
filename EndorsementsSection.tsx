import { Quote, ShieldCheck } from 'lucide-react';
import { ENDORSEMENTS } from '../data/portfolioData';

interface EndorsementsSectionProps {
  onRequestVerification: (referenceName: string) => void;
}

export function EndorsementsSection({ onRequestVerification }: EndorsementsSectionProps) {
  return (
    <section
      id="endorsements"
      className="relative py-24 md:py-32 border-t border-white/[0.08] bg-[#0B0D12]"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#D4AF37] mb-4">
              Leadership &amp; Supervision References
            </p>
            <h2
              className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#F8F7F4] leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              Executive Endorsements
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onRequestVerification('All Professional References')}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium text-[#D4AF37] border border-[#D4AF37]/40 bg-[#141821] rounded-md hover:bg-[#D4AF37]/10 hover:border-[#D4AF37] transition-all duration-200 whitespace-nowrap shrink-0 self-start md:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Request Direct Verification</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {ENDORSEMENTS.map((item) => (
            <article
              key={item.id}
              className="relative bg-[#141821]/85 border border-white/[0.08] rounded-lg p-7 sm:p-8 flex flex-col justify-between hover:border-[#D4AF37]/35 transition-colors duration-200"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <Quote className="w-5 h-5 text-[#D4AF37]/75" aria-hidden="true" />
                  <span className="text-xs text-[#9CA3AF]">{item.context}</span>
                </div>

                <blockquote className="font-serif italic text-xl sm:text-[21px] text-[#F8F7F4]/95 leading-relaxed mb-8">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <div className="pt-5 border-t border-white/[0.08] flex items-end justify-between gap-4">
                <div>
                  <p className="font-serif text-xl font-semibold text-[#F8F7F4]">
                    {item.name}
                  </p>
                  <p className="text-xs font-medium text-[#D4AF37] mt-0.5">{item.title}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onRequestVerification(item.name)}
                  className="text-xs font-medium text-[#9CA3AF] hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-sm px-1 py-0.5"
                >
                  Verify →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
