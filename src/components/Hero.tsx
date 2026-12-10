import { useEffect, useState } from 'react';
import { ArrowRight, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE, PROFILE_PHOTO_PATH } from '../data/portfolioData';

interface HeroProps {
  onExploreWork: () => void;
}

const TYPING_TITLES = [
  'AI / GenAI Developer',
  'AI / GenAI Intern · AI India Innovations',
  'Python & Software Developer',
  'Speech AI & LLM Systems Builder',
];

const FLOATING_PARTICLES = [
  { top: '14%', left: '8%', size: 10, delay: 0, duration: 6 },
  { top: '26%', left: '46%', size: 7, delay: 1.2, duration: 7.5 },
  { top: '68%', left: '16%', size: 8, delay: 0.6, duration: 6.8 },
  { top: '76%', left: '52%', size: 11, delay: 1.8, duration: 8 },
  { top: '18%', right: '8%', size: 9, delay: 0.9, duration: 7 },
  { top: '72%', right: '10%', size: 7, delay: 2.1, duration: 6.4 },
];

function createTransparentCutout(src: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const w = img.naturalWidth;
      const h = img.naturalHeight;
      if (!w || !h) {
        reject(new Error('Invalid image dimensions'));
        return;
      }

      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Canvas context unavailable'));
        return;
      }

      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, w, h);
      const data = imageData.data;
      const total = w * h;
      const visited = new Uint8Array(total);
      const isBg = new Uint8Array(total);

      const isNearWhite = (idx: number, minLum: number, maxSpread: number) => {
        const p = idx * 4;
        const r = data[p];
        const g = data[p + 1];
        const b = data[p + 2];
        const maxC = Math.max(r, g, b);
        const minC = Math.min(r, g, b);
        return minC >= minLum && maxC - minC <= maxSpread;
      };

      const queue = new Int32Array(total);
      let head = 0;
      let tail = 0;

      const enqueue = (idx: number) => {
        if (!visited[idx] && isNearWhite(idx, 228, 24)) {
          visited[idx] = 1;
          isBg[idx] = 1;
          queue[tail++] = idx;
        }
      };

      for (let x = 0; x < w; x++) {
        enqueue(x);
        enqueue((h - 1) * w + x);
      }
      for (let y = 0; y < h; y++) {
        enqueue(y * w);
        enqueue(y * w + (w - 1));
      }

      while (head < tail) {
        const curr = queue[head++];
        const cx = curr % w;
        const cy = (curr - cx) / w;
        if (cx > 0) enqueue(curr - 1);
        if (cx < w - 1) enqueue(curr + 1);
        if (cy > 0) enqueue(curr - w);
        if (cy < h - 1) enqueue(curr + w);
      }

      const armTopY = Math.floor(h * 0.48);
      const leftZoneMaxX = Math.floor(w * 0.38);
      const rightZoneMinX = Math.floor(w * 0.62);
      for (let y = armTopY; y < h; y++) {
        for (let x = 0; x < w; x++) {
          if (x > leftZoneMaxX && x < rightZoneMinX) continue;
          const idx = y * w + x;
          if (!visited[idx] && isNearWhite(idx, 245, 10)) {
            visited[idx] = 1;
            isBg[idx] = 1;
            queue[tail++] = idx;
            while (head < tail) {
              const curr = queue[head++];
              const cx = curr % w;
              const cy = (curr - cx) / w;
              const trySeed = (nIdx: number, nx: number) => {
                if (nx > leftZoneMaxX && nx < rightZoneMinX) return;
                if (!visited[nIdx] && isNearWhite(nIdx, 232, 18)) {
                  visited[nIdx] = 1;
                  isBg[nIdx] = 1;
                  queue[tail++] = nIdx;
                }
              };
              if (cx > 0) trySeed(curr - 1, cx - 1);
              if (cx < w - 1) trySeed(curr + 1, cx + 1);
              if (cy > 0) trySeed(curr - w, cx);
              if (cy < h - 1) trySeed(curr + w, cx);
            }
          }
        }
      }

      for (let i = 0; i < total; i++) {
        if (isBg[i]) {
          data[i * 4 + 3] = 0;
        }
      }

      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const idx = y * w + x;
          if (isBg[idx]) continue;
          const touchesBg =
            isBg[idx - 1] || isBg[idx + 1] || isBg[idx - w] || isBg[idx + w];
          if (!touchesBg) continue;

          const p = idx * 4;
          const lum = (data[p] + data[p + 1] + data[p + 2]) / 3;
          const spread =
            Math.max(data[p], data[p + 1], data[p + 2]) -
            Math.min(data[p], data[p + 1], data[p + 2]);
          if (lum > 185 && spread < 32) {
            const factor = Math.max(0, Math.min(1, (245 - lum) / 60));
            data[p + 3] = Math.round(data[p + 3] * factor);
          }
        }
      }

      ctx.putImageData(imageData, 0, 0);
      resolve(canvas.toDataURL('image/png'));
    };
    img.onerror = () => reject(new Error('Failed to load portrait for cutout'));
    img.src = src;
  });
}

export default function Hero({ onExploreWork }: HeroProps) {
  const firstName = 'Sanika';
  const lastNames = 'Dadaso Gurav';
  const [cutoutSrc, setCutoutSrc] = useState<string | null>(null);
  const [titleIndex, setTitleIndex] = useState(0);
  const [typedLength, setTypedLength] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let active = true;
    createTransparentCutout(PROFILE_PHOTO_PATH)
      .then((pngUrl) => {
        if (active) setCutoutSrc(pngUrl);
      })
      .catch(() => {
        // Fallback gracefully to original path with multiply blend
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const currentText = TYPING_TITLES[titleIndex];
    let timeoutId: number;

    if (!isDeleting && typedLength < currentText.length) {
      timeoutId = window.setTimeout(() => setTypedLength((len) => len + 1), 55);
    } else if (!isDeleting && typedLength === currentText.length) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 1700);
    } else if (isDeleting && typedLength > 0) {
      timeoutId = window.setTimeout(() => setTypedLength((len) => len - 1), 30);
    } else {
      setIsDeleting(false);
      setTitleIndex((idx) => (idx + 1) % TYPING_TITLES.length);
    }

    return () => window.clearTimeout(timeoutId);
  }, [titleIndex, typedLength, isDeleting]);

  const typedTitle = TYPING_TITLES[titleIndex].slice(0, typedLength);

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-75px)] flex items-center py-10 sm:py-14 overflow-hidden"
    >
      {/* Full-Screen Luminous Lavender-Purple Gradient Backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none overflow-hidden"
      >
        <div className="absolute inset-0 bg-[linear-gradient(125deg,#F3EDFF_0%,#E9DDFF_38%,#CBB6FF_74%,#A485FA_100%)]" />
        <div className="absolute -top-24 -left-24 w-[480px] h-[480px] rounded-full bg-white/55 blur-3xl" />
        <div className="absolute top-16 right-[10%] w-[460px] h-[400px] rounded-full bg-[#B49AFB]/45 blur-3xl" />

        {/* Subtle Left Edge Circuit Lines */}
        <svg
          viewBox="0 0 220 340"
          fill="none"
          className="hidden md:block absolute left-0 top-20 w-44 h-72 opacity-35"
        >
          <path
            d="M0 30 H45 L72 57 H110 M0 85 H65 L92 112 H140 M0 155 H38 L62 179 H98 M0 225 H52 L82 255 H128"
            stroke="#542BC5"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="110" cy="57" r="3" fill="#542BC5" />
          <circle cx="140" cy="112" r="3" fill="#542BC5" />
          <circle cx="98" cy="179" r="3" fill="#542BC5" />
          <circle cx="128" cy="255" r="3" fill="#542BC5" />
        </svg>

        {/* Floating Subtle Light Particles */}
        {FLOATING_PARTICLES.map((particle, idx) => (
          <motion.span
            key={idx}
            animate={{
              y: [0, -14, 0, 10, 0],
              opacity: [0.35, 0.85, 0.45, 0.8, 0.35],
              scale: [1, 1.18, 0.95, 1.1, 1],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: particle.delay,
            }}
            style={{
              top: particle.top,
              left: particle.left,
              right: particle.right,
              width: particle.size,
              height: particle.size,
            }}
            className="absolute rounded-full bg-white/80 shadow-[0_0_16px_rgba(84,43,197,0.45)]"
          />
        ))}

        {/* Bottom Organic Wave Blend */}
        <svg
          viewBox="0 0 1440 140"
          preserveAspectRatio="none"
          className="absolute bottom-0 inset-x-0 w-full h-24 sm:h-32"
        >
          <path
            d="M0,48 C290,122 560,12 890,82 C1140,130 1310,62 1440,34 L1440,140 L0,140 Z"
            fill="#F3EDFF"
            fillOpacity="0.65"
          />
          <path
            d="M0,88 C340,26 680,136 1020,74 C1210,36 1350,74 1440,94 L1440,140 L0,140 Z"
            fill="#F3EDFF"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
          {/* Left Side: Animated SG Badge, Heading, Typing Role, CTAs & Socials */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-7 py-2 sm:py-4"
          >
            <div className="inline-flex items-center gap-3">
              <motion.span
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#542BC5] to-[#7D56F3] text-white font-display font-bold text-xs flex items-center justify-center shadow-[0_6px_16px_-4px_rgba(84,43,197,0.45)]"
              >
                SG
              </motion.span>
              <p className="inline-flex items-center gap-2 text-base sm:text-lg font-semibold text-[#17142F]">
                <Sparkles className="w-5 h-5 text-[#542BC5]" aria-hidden="true" />
                <span>Hello, I&apos;m 👋</span>
              </p>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl xl:text-[56px] font-bold tracking-tight leading-[1.08] mt-4">
              <span className="text-[#542BC5]">{firstName}</span>{' '}
              <span className="text-[#17142F]">{lastNames}</span>
            </h1>

            {/* Animated Typing Title */}
            <div className="mt-3 min-h-[28px] flex items-center">
              <p className="text-sm sm:text-base font-bold tracking-[0.06em] uppercase text-[#542BC5]">
                <span>{typedTitle}</span>
                <span
                  aria-hidden="true"
                  className="inline-block w-[2px] h-4 bg-[#542BC5] ml-1 align-middle animate-pulse"
                />
              </p>
            </div>

            <p className="mt-4 text-sm sm:text-[16px] text-[#302078]/85 max-w-[540px] leading-relaxed font-medium">
              {PROFILE.heroLead}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onExploreWork}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#542BC5] to-[#6E44E8] text-white text-sm font-semibold shadow-[0_12px_26px_-6px_rgba(84,43,197,0.55)] hover:shadow-[0_16px_30px_-6px_rgba(84,43,197,0.65)] hover:brightness-105 transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#542BC5]"
              >
                Explore My Work
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/85 backdrop-blur-sm border border-[#542BC5]/35 text-[#302078] hover:bg-white hover:border-[#542BC5] text-sm font-semibold shadow-xs transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#542BC5]"
              >
                Connect With Me
                <span className="w-5 h-5 rounded-md bg-[#302078] text-white inline-flex items-center justify-center">
                  <Linkedin className="w-3 h-3" aria-hidden="true" />
                </span>
              </a>
            </div>

            {/* Social Media Icons */}
            <div className="mt-6 flex items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#302078]/70">
                Follow:
              </span>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="w-9 h-9 rounded-full bg-white/80 border border-white text-[#302078] hover:bg-[#542BC5] hover:text-white flex items-center justify-center shadow-xs transition-all hover:-translate-y-0.5"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="w-9 h-9 rounded-full bg-white/80 border border-white text-[#302078] hover:bg-[#542BC5] hover:text-white flex items-center justify-center shadow-xs transition-all hover:-translate-y-0.5"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email Sanika Gurav"
                className="w-9 h-9 rounded-full bg-white/80 border border-white text-[#302078] hover:bg-[#542BC5] hover:text-white flex items-center justify-center shadow-xs transition-all hover:-translate-y-0.5"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Right Side: Clean Transparent Cutout Portrait & Locked Orbital Arc */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: 'easeOut', delay: 0.08 }}
            className="lg:col-span-5 relative flex items-center justify-center lg:-ml-6 min-h-[320px] sm:min-h-[380px]"
          >
            <div className="relative w-[300px] sm:w-[345px] lg:w-[385px] flex items-end justify-center">
              <img
                src={cutoutSrc ?? PROFILE_PHOTO_PATH}
                alt="Portrait of Sanika Dadaso Gurav, AI and GenAI Developer"
                className={`relative z-10 w-[82%] h-auto max-h-[350px] sm:max-h-[395px] object-contain object-top select-none [mask-image:linear-gradient(to_bottom,black_80%,transparent_98%)] ${
                  cutoutSrc
                    ? 'drop-shadow-[0_14px_26px_rgba(48,32,120,0.2)]'
                    : 'mix-blend-multiply'
                }`}
              />

              <motion.svg
                viewBox="0 0 420 360"
                fill="none"
                aria-hidden="true"
                animate={{ opacity: [0.85, 1, 0.85] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-0 w-full h-full pointer-events-none z-20"
              >
                <defs>
                  <linearGradient id="heroOrbitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
                    <stop offset="50%" stopColor="#B49AFB" stopOpacity="0.78" />
                    <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.95" />
                  </linearGradient>
                  <linearGradient id="orbitFadeMaskGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#000000" />
                    <stop offset="44%" stopColor="#000000" />
                    <stop offset="62%" stopColor="#FFFFFF" />
                    <stop offset="100%" stopColor="#FFFFFF" />
                  </linearGradient>
                  <filter id="orbitGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <mask id="clearFaceMask">
                    <rect width="420" height="360" fill="url(#orbitFadeMaskGrad)" />
                  </mask>
                </defs>
                <g mask="url(#clearFaceMask)">
                  <ellipse
                    cx="210"
                    cy="244"
                    rx="182"
                    ry="66"
                    transform="rotate(-11 210 244)"
                    stroke="url(#heroOrbitGrad)"
                    strokeWidth="2.4"
                    filter="url(#orbitGlow)"
                  />
                  <circle cx="38" cy="268" r="3.8" fill="#FFFFFF" filter="url(#orbitGlow)" />
                  <circle cx="384" cy="214" r="3.5" fill="#FFFFFF" filter="url(#orbitGlow)" />
                </g>
              </motion.svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
