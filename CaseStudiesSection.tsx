import { ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES, type CaseStudy } from '../data/portfolioData';

interface CaseStudiesSectionProps {
  onSelectStudy: (study: CaseStudy) => void;
}

export function CaseStudiesSection({ onSelectStudy }: CaseStudiesSectionProps) {
  return (
    <section
      id="case-studies"
      className="relative py-24 md:py-32 border-t border-white/[0.08] bg-[#0B0D12]"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#D4AF37] mb-4">
              Selected Operational Briefs
            </p>
            <h2
              className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#F8F7F4] leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              Signature Capabilities &amp; Case Studies
            </h2>
          </div>
          <p className="text-sm text-[#9CA3AF] max-w-sm leading-relaxed">
            Select any operational brief below to inspect the context, execution methodology, and
            verified business impact.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {CASE_STUDIES.map((study) => (
            <button
              key={study.id}
              type="button"
              onClick={() => onSelectStudy(study)}
              className="group relative text-left flex flex-col justify-between bg-[#141821] border border-white/[0.08] rounded-lg p-7 sm:p-8 hover:border-[#D4AF37]/50 hover:shadow-[0_0_32px_rgba(212,175,55,0.08)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <span className="text-xs font-medium tracking-[0.12em] text-[#D4AF37] tabular-nums">
                    {study.index} · {study.domain}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#9CA3AF] group-hover:text-[#D4AF37] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 shrink-0" />
                </div>

                <h3 className="font-serif text-2xl font-semibold text-[#F8F7F4] leading-snug mb-6 group-hover:text-[#D4AF37] transition-colors duration-200">
                  {study.title}
                </h3>

                <div className="space-y-4 text-sm leading-relaxed">
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9CA3AF]/80 mb-1">
                      Context
                    </span>
                    <p className="text-[#9CA3AF]">{study.context}</p>
                  </div>

                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9CA3AF]/80 mb-1">
                      Action
                    </span>
                    <p className="text-[#F8F7F4]/85">{study.action}</p>
                  </div>

                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9CA3AF]/80 mb-1">
                      Impact
                    </span>
                    <p className="text-[#F8F7F4]/95">{study.impact}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-white/[0.08] flex items-center justify-between text-xs font-medium text-[#D4AF37]">
                <span>Inspect Full Operational Brief</span>
                <span aria-hidden="true" className="group-hover:translate-x-1 transition-transform duration-200">
                  →
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
