import { useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export function SkillsSection() {
  const [selectedSkill, setSelectedSkill] = useState<{
    name: string;
    category: string;
    appliedAt: string;
  } | null>(null);

  return (
    <section
      id="skills"
      className="relative py-24 md:py-32 border-t border-white/[0.08] bg-[#0B0D12]"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#D4AF37] mb-4">
              Core Competencies &amp; Systems
            </p>
            <h2
              className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#F8F7F4] leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              Skills &amp; Technical Stack
            </h2>
          </div>
          <p className="text-sm text-[#9CA3AF] max-w-sm leading-relaxed">
            Select any capability below to view the enterprise environments where it was applied.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.id}
              className="relative bg-[#141821]/85 border border-white/[0.08] rounded-lg p-7 sm:p-8 flex flex-col"
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent"
              />

              <h3 className="font-serif text-2xl font-semibold text-[#F8F7F4] mb-1.5">
                {category.title}
              </h3>
              <p className="text-xs text-[#9CA3AF] mb-6 pb-5 border-b border-white/[0.08]">
                {category.subtitle}
              </p>

              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill) => {
                  const isActive = selectedSkill?.name === skill.name;
                  return (
                    <button
                      key={skill.name}
                      type="button"
                      onClick={() =>
                        setSelectedSkill(
                          isActive
                            ? null
                            : {
                                name: skill.name,
                                category: category.title,
                                appliedAt: skill.appliedAt,
                              }
                        )
                      }
                      aria-pressed={isActive}
                      className={`text-left px-3.5 py-2 rounded-md text-xs sm:text-[13px] font-medium border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                        isActive
                          ? 'bg-[#D4AF37]/15 border-[#D4AF37] text-[#F8F7F4] shadow-[0_0_16px_rgba(212,175,55,0.16)]'
                          : 'bg-[#0B0D12]/70 border-white/[0.08] text-[#E5E2DC] hover:border-[#D4AF37]/45 hover:text-[#F8F7F4]'
                      }`}
                    >
                      {skill.name}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Applied Context Strip */}
        <div className="mt-6 min-h-[56px] bg-[#141821]/60 border border-white/[0.08] rounded-lg px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          {selectedSkill ? (
            <>
              <div className="text-sm text-[#F8F7F4]">
                <span className="text-[#D4AF37] font-medium">{selectedSkill.name}</span>
                <span className="text-[#9CA3AF]"> — {selectedSkill.category}</span>
              </div>
              <div className="text-xs sm:text-sm text-[#9CA3AF]">
                <span className="text-[#F8F7F4]/80 font-medium">Applied at: </span>
                {selectedSkill.appliedAt}
              </div>
            </>
          ) : (
            <p className="text-xs sm:text-sm text-[#9CA3AF]">
              Operational fluency across multi-channel CRM, enterprise ticketing queues, remote
              hardware diagnostics, and high-stakes financial policy review.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
