import { useEffect } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import type { CaseStudy } from '../data/portfolioData';

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
}

export function CaseStudyModal({ study, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    if (!study) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [study, onClose]);

  if (!study) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#141821] border border-white/[0.12] rounded-lg p-6 sm:p-10 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/70 to-transparent" />

        <div className="flex items-start justify-between gap-6 mb-6">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#D4AF37] mb-2">
              {study.index} · {study.domain}
            </p>
            <h3
              id="case-study-modal-title"
              className="font-serif text-2xl sm:text-3xl font-semibold text-[#F8F7F4] leading-tight"
            >
              {study.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study details"
            className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-white/[0.1] bg-[#0B0D12]/60 text-[#9CA3AF] hover:text-[#F8F7F4] hover:border-[#D4AF37]/50 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-6 text-sm sm:text-base">
          <div className="pb-5 border-b border-white/[0.08]">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9CA3AF] mb-1.5">
              Operational Context
            </p>
            <p className="text-[#F8F7F4]/90 leading-relaxed">{study.context}</p>
          </div>

          <div className="pb-5 border-b border-white/[0.08]">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9CA3AF] mb-1.5">
              Execution &amp; Methodology
            </p>
            <p className="text-[#F8F7F4]/90 leading-relaxed mb-4">{study.action}</p>
            <ul className="space-y-2.5">
              {study.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#9CA3AF]">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pb-5 border-b border-white/[0.08]">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9CA3AF] mb-1.5">
              Verified Impact
            </p>
            <p className="text-[#F8F7F4] leading-relaxed">{study.impact}</p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <div className="text-xs text-[#9CA3AF]">
              <span className="text-[#D4AF37] font-medium">Protocols: </span>
              {study.protocols.join(' · ')}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 text-sm font-medium text-[#0B0D12] bg-[#D4AF37] rounded-md hover:bg-[#e0be4c] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F7F4]"
            >
              Close Brief
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
