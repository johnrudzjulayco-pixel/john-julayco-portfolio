export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#0B0D12] py-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <a
            href="#hero"
            className="font-serif text-xl font-semibold tracking-wider text-[#F8F7F4] hover:text-[#D4AF37] transition-colors"
          >
            JJ
          </a>
          <span aria-hidden="true" className="text-white/20">|</span>
          <p className="text-xs text-[#9CA3AF]">
            © {new Date().getFullYear()} John Rodulf Julayco. All rights reserved.
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-6 text-xs text-[#9CA3AF]">
          <a href="#about" className="hover:text-[#D4AF37] transition-colors">
            About
          </a>
          <a href="#case-studies" className="hover:text-[#D4AF37] transition-colors">
            Case Studies
          </a>
          <a href="#experience" className="hover:text-[#D4AF37] transition-colors">
            Experience
          </a>
          <a href="#skills" className="hover:text-[#D4AF37] transition-colors">
            Skills
          </a>
          <a href="#endorsements" className="hover:text-[#D4AF37] transition-colors">
            Endorsements
          </a>
          <a href="#contact" className="hover:text-[#D4AF37] transition-colors">
            Contact
          </a>
        </nav>
      </div>
    </footer>
  );
}
