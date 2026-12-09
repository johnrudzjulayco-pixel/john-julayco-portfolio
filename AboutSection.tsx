import { METRIC_STATS } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 md:py-32 border-t border-white/[0.08]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Executive Narrative */}
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#D4AF37] mb-4">
              Executive Summary
            </p>
            <h2
              className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#F8F7F4] leading-[1.12] mb-6"
              style={{ textWrap: 'balance' }}
            >
              Calm Conflict Resolution Meets Precision Technical Diagnostics
            </h2>
            <div className="space-y-5 text-[15px] sm:text-base text-[#9CA3AF] leading-[1.75] max-w-xl">
              <p>
                Across more than ten years on the front lines of global customer operations, I have
                built a career around stepping into moments where stakes are highest—high-value
                property damage disputes, urgent healthcare prior authorizations, and complex
                hardware or broadband outages.
              </p>
              <p>
                My approach pairs disciplined active listening with structured root-cause analysis.
                Whether mediating a tense multi-party hospitality claim or guiding a non-technical
                customer through modem and smart-device isolation, I bridge analytical policy
                judgment with composed, empathetic communication that protects both brand integrity
                and long-term retention.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#9CA3AF]">
              <span>Hospitality &amp; Risk</span>
              <span aria-hidden="true" className="text-[#D4AF37]/60">·</span>
              <span>E-Commerce Hardware</span>
              <span aria-hidden="true" className="text-[#D4AF37]/60">·</span>
              <span>Healthcare Prior Auth</span>
              <span aria-hidden="true" className="text-[#D4AF37]/60">·</span>
              <span>Broadband &amp; Telecom</span>
            </div>
          </div>

          {/* Right Column: 4 Luxury Metric Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {METRIC_STATS.map((stat) => (
              <div
                key={stat.id}
                className="relative bg-[#141821]/85 border border-white/[0.08] rounded-lg p-6 sm:p-7 hover:border-[#D4AF37]/40 transition-colors duration-200"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/65 to-transparent"
                />
                <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#F8F7F4] tabular-nums tracking-tight mb-2">
                  {stat.value}
                </p>
                <p className="text-sm font-semibold text-[#D4AF37] mb-2 leading-snug">
                  {stat.label}
                </p>
                <p className="text-xs sm:text-[13px] text-[#9CA3AF] leading-relaxed">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
