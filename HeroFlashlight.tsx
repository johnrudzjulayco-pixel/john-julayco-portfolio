import { useCallback, useRef, useState } from 'react';
import { ArrowDownRight, Mail } from 'lucide-react';
import { HERO_PORTRAIT_URL } from '../data/portfolioData';

export function HeroFlashlight() {
  const heroRef = useRef<HTMLElement>(null);
  const frameRef = useRef<number | null>(null);
  const [imageError, setImageError] = useState(false);

  const updateSpotlight = useCallback((clientX: number, clientY: number) => {
    const el = heroRef.current;
    if (!el) return;

    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
    }

    frameRef.current = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * 100;
      const y = ((clientY - rect.top) / rect.height) * 100;
      const clampedX = Math.max(0, Math.min(100, x));
      const clampedY = Math.max(0, Math.min(100, y));

      el.style.setProperty('--mouse-x', `${clampedX.toFixed(2)}%`);
      el.style.setProperty('--mouse-y', `${clampedY.toFixed(2)}%`);
    });
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      onMouseMove={(e) => updateSpotlight(e.clientX, e.clientY)}
      onTouchStart={(e) => {
        if (e.touches[0]) {
          updateSpotlight(e.touches[0].clientX, e.touches[0].clientY);
        }
      }}
      onTouchMove={(e) => {
        if (e.touches[0]) {
          updateSpotlight(e.touches[0].clientX, e.touches[0].clientY);
        }
      }}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#0B0D12] flex items-center pt-20 pb-16"
    >
      {/* Dim Ambient Base Architectural Texture (Always subtly visible outside beam) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hero-grid-texture opacity-25"
      />

      {/* Ambient base portrait layer (clearly visible even outside the flashlight beam) */}
      {!imageError && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <img
            src={HERO_PORTRAIT_URL}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-[72%_center] md:object-center opacity-[0.48] brightness-105 contrast-105"
          />
        </div>
      )}

      {/* Interactive Flashlight Reveal Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hero-flashlight-layer"
        style={{
          maskPosition: 'center',
        }}
      >
        {!imageError ? (
          <img
            src={HERO_PORTRAIT_URL}
            alt="Portrait of John Rodulf Julayco in an architectural studio"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-[72%_center] md:object-center brightness-115 contrast-105"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#141821] via-[#0B0D12] to-[#1a160c]" />
        )}

        {/* Fine gold architectural grid revealed inside the beam */}
        <div className="absolute inset-0 hero-grid-texture opacity-40 mix-blend-screen" />
      </div>

      {/* Warm Gold Spotlight Ambient Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hero-gold-ambient"
      />

      {/* Measured Contrast Scrim for WCAG AA Readability on Left Editorial Column without darkening face */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B0D12]/90 via-[#0B0D12]/50 via-45% to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B0D12] to-transparent"
      />

      {/* Foreground Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-[13px] font-medium tracking-[0.18em] uppercase text-[#D4AF37] mb-5">
            Available for Remote Operations &amp; Executive Support Roles
          </p>

          <h1
            className="font-serif font-semibold tracking-tight text-[#F8F7F4] leading-[1.04] mb-5"
            style={{
              fontSize: 'clamp(2.75rem, 5.5vw, 4.75rem)',
              textWrap: 'balance',
            }}
          >
            John Rodulf Julayco
          </h1>

          <p className="font-serif italic text-xl sm:text-2xl text-[#E5E2DC] leading-snug mb-6 max-w-xl">
            Customer Service &amp; Technical Support Professional
          </p>

          <p className="text-base sm:text-[17px] text-[#9CA3AF] leading-relaxed mb-10 max-w-xl">
            Over 10 years of experience resolving complex customer issues, handling high-stakes
            escalations, assessing financial disputes, and improving support processes across global
            hospitality, e-commerce, and telecommunications industries.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#experience"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-[#0B0D12] bg-[#D4AF37] rounded-md hover:bg-[#e0be4c] hover:shadow-[0_0_28px_rgba(212,175,55,0.28)] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F7F4]"
            >
              <span>Explore My Experience</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-medium text-[#F8F7F4] bg-[#141821]/75 backdrop-blur-sm border border-white/[0.14] rounded-md hover:border-[#D4AF37]/60 hover:text-[#D4AF37] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <Mail className="w-4 h-4" />
              <span>Get In Touch</span>
            </a>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Illumination Cue */}
      <div className="pointer-events-none absolute bottom-6 inset-x-0 z-10 hidden md:block">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 flex items-center justify-between text-xs text-[#9CA3AF]/75">
          <span>Move cursor across canvas to illuminate studio portrait</span>
          <span>Talisay City, Cebu · Global Remote Shifts</span>
        </div>
      </div>
    </section>
  );
}
