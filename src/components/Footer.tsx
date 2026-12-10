import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-r from-[#11102F] via-[#261866] to-[#11102F] text-white">
      {/* Subtle purple glowing wave background */}
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-45"
      >
        <defs>
          <linearGradient id="footerWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#542BC5" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#B49AFB" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#542BC5" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <path
          d="M0,78 C240,26 480,108 720,60 C960,12 1200,96 1440,42 L1440,120 L0,120 Z"
          fill="url(#footerWaveGrad)"
        />
        <path
          d="M0,62 C310,98 540,14 820,72 C1060,118 1260,34 1440,68"
          fill="none"
          stroke="#B49AFB"
          strokeOpacity="0.32"
          strokeWidth="1.5"
        />
      </svg>

      {/* Soft ambient purple glow spot */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 -translate-x-1/2 -top-10 w-[560px] h-24 rounded-full bg-[#7A52E8]/25 blur-2xl pointer-events-none"
      />

      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left">
        {/* Left: SG Logo + Name | Title */}
        <div className="flex items-center gap-2.5 text-sm">
          <span
            aria-hidden="true"
            className="font-display font-bold text-lg tracking-tight bg-gradient-to-r from-[#B49AFB] to-white bg-clip-text text-transparent"
          >
            SG
          </span>
          <span className="font-semibold text-white">{PROFILE.name}</span>
          <span aria-hidden="true" className="text-[#B49AFB]/60">
            |
          </span>
          <span className="text-xs sm:text-[13px] text-[#D7CBFF]">{PROFILE.shortTitle}</span>
        </div>

        {/* Center: Tagline */}
        <p className="text-xs sm:text-[13px] italic text-[#E7DEFF] tracking-wide">
          &ldquo;Innovating with AI &bull; Building for a Better Tomorrow&rdquo;
        </p>

        {/* Right: Copyright */}
        <p className="text-xs text-[#D7CBFF]/85">
          &copy; 2026 {PROFILE.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
