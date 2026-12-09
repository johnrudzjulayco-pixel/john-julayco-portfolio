import { GraduationCap } from 'lucide-react';
import { EXPERIENCE_TIMELINE } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative py-24 md:py-32 border-t border-white/[0.08] bg-[#0B0D12]"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl mb-16">
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#D4AF37] mb-4">
            Career Chronology · 2014 – 2026
          </p>
          <h2
            className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#F8F7F4] leading-[1.12] mb-4"
            style={{ textWrap: 'balance' }}
          >
            Ten Years of Enterprise CX &amp; Escalation Leadership
          </h2>
          <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
            A decade of progressive frontline diagnostics, Tier-2 conflict mediation, healthcare
            liaison, and hospitality risk advisory across global operations centers.
          </p>
        </div>

        {/* Vertical Luxury Timeline */}
        <div className="relative pl-7 sm:pl-10">
          {/* Hairline vertical track */}
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-3 top-2 bottom-2 w-[1px] bg-gradient-to-b from-[#D4AF37]/70 via-white/[0.12] to-transparent"
          />

          <div className="space-y-8">
            {EXPERIENCE_TIMELINE.map((item, idx) => (
              <article key={item.id} className="relative group">
                {/* Glowing Gold Node Marker */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[25px] sm:-left-[33px] top-7 w-3 h-3 rounded-full border transition-all duration-200 ${
                    idx === 0
                      ? 'bg-[#D4AF37] border-[#D4AF37] shadow-[0_0_16px_rgba(212,175,55,0.65)]'
                      : 'bg-[#0B0D12] border-[#D4AF37]/70 group-hover:bg-[#D4AF37] group-hover:shadow-[0_0_14px_rgba(212,175,55,0.5)]'
                  }`}
                />

                <div className="bg-[#141821]/85 border border-white/[0.08] rounded-lg p-6 sm:p-8 hover:border-[#D4AF37]/35 transition-colors duration-200">
                  <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 mb-4">
                    <div>
                      <h3 className="font-serif text-2xl font-semibold text-[#F8F7F4] leading-snug">
                        {item.role}
                      </h3>
                      <p className="text-sm font-medium text-[#D4AF37] mt-1">
                        {item.company}
                        <span className="text-[#9CA3AF] font-normal"> · {item.domain}</span>
                      </p>
                    </div>

                    <p className="font-mono text-xs text-[#9CA3AF] tabular-nums whitespace-nowrap shrink-0">
                      {item.period}
                    </p>
                  </div>

                  <ul className="space-y-2.5 text-sm sm:text-[15px] text-[#9CA3AF] leading-relaxed">
                    {item.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-[#D4AF37]/70 shrink-0"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          {/* Education Footer Note */}
          <div className="mt-10 bg-[#141821]/50 border border-white/[0.08] rounded-lg p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-10 h-10 rounded-md bg-[#0B0D12] border border-white/[0.1] flex items-center justify-center text-[#D4AF37] shrink-0">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#D4AF37] mb-0.5">
                  Academic Foundation
                </p>
                <p className="font-serif text-xl font-semibold text-[#F8F7F4]">
                  Talisay City College
                </p>
              </div>
            </div>
            <p className="text-sm text-[#9CA3AF]">Industrial Technology (Vocational)</p>
          </div>
        </div>
      </div>
    </section>
  );
}
