import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { motion, useScroll, useSpring } from 'motion/react';
import { NAV_ITEMS, PROFILE, RESUME_PDF_PATH } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
  isScrolled: boolean;
  onNavigate: (sectionId: string) => void;
}

export default function Navbar({ activeSection, isScrolled, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  const handleLinkClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        isScrolled
          ? 'bg-[#F3EDFF]/90 backdrop-blur-md border-b border-white/70 shadow-[0_6px_28px_-12px_rgba(48,32,120,0.2)]'
          : 'bg-[#F3EDFF]/40 backdrop-blur-xs'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
        {/* Left: Animated SG Logo & Identity */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="flex items-center gap-2.5 shrink-0 group focus-visible:outline-2 focus-visible:outline-[#542BC5] rounded-xl"
        >
          <motion.span
            aria-hidden="true"
            whileHover={{ scale: 1.08, rotate: -3 }}
            transition={{ type: 'spring', stiffness: 320, damping: 18 }}
            className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#542BC5] to-[#7D56F3] text-white font-display font-bold text-lg tracking-tight flex items-center justify-center shadow-[0_6px_16px_-4px_rgba(84,43,197,0.45)]"
          >
            SG
          </motion.span>
          <span className="leading-tight">
            <span className="block font-display text-[15px] font-bold text-[#17142F] whitespace-nowrap">
              {PROFILE.name}
            </span>
            <span className="block text-[11px] font-medium text-[#302078]/80 whitespace-nowrap">
              {PROFILE.shortTitle}
            </span>
          </span>
        </a>

        {/* Center: Desktop Navigation with Active Highlight & Animated Hover Underline */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1.5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative px-4 py-1.5 rounded-full text-[13px] font-semibold transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#542BC5] ${
                  isActive
                    ? 'bg-[#542BC5] text-white shadow-[0_6px_16px_-4px_rgba(84,43,197,0.5)]'
                    : 'text-[#17142F]/85 hover:text-[#542BC5] hover:bg-white/60'
                }`}
              >
                <span>{item.label}</span>
                {!isActive && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 right-4 bottom-1 h-[2px] rounded-full bg-[#542BC5] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Download Resume + Mobile Menu Trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={RESUME_PDF_PATH}
            download="Sanika_Gurav_CV.pdf"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#302078] hover:bg-[#542BC5] text-white text-[13px] font-semibold shadow-[0_8px_20px_-6px_rgba(48,32,120,0.45)] transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#542BC5]"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            Download Resume
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden w-10 h-10 rounded-xl bg-white/80 border border-white text-[#17142F] flex items-center justify-center shadow-xs hover:bg-white transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Scroll Progress Indicator Bar */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="h-[3px] w-full origin-left bg-gradient-to-r from-[#542BC5] via-[#7A52E8] to-[#B49AFB]"
      />

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-md border-b border-[#E5DFFF] px-4 py-4 shadow-lg">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#542BC5] text-white'
                      : 'text-[#17142F] hover:bg-[#F3EDFF] hover:text-[#542BC5]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href={RESUME_PDF_PATH}
              download="Sanika_Gurav_CV.pdf"
              className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#302078] hover:bg-[#542BC5] text-white text-sm font-semibold transition-colors"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              Download Resume
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
