import { ArrowRight, GraduationCap, Sparkles, Target, User } from 'lucide-react';
import { motion } from 'motion/react';
import {
  ABOUT_LAPTOP_IMAGE,
  EDUCATION,
  JOURNEY_MILESTONES,
  PROFILE,
  PROFILE_PHOTO_PATH,
} from '../data/portfolioData';

interface AboutProps {
  onKnowMore: () => void;
}

export default function About({ onKnowMore }: AboutProps) {
  return (
    <section id="about" className="py-16 sm:py-20 bg-[#F3EDFF]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Top Block: About Me Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.45 }}
          className="bg-white/85 backdrop-blur-md border border-white rounded-[28px] p-6 sm:p-9 lg:p-11 shadow-[0_16px_44px_-14px_rgba(48,32,120,0.14)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8 lg:gap-10 items-center">
            {/* Left: Profile & AI Illustration Visual */}
            <div className="space-y-4">
              <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#EFE7FF] to-[#E2D4FF] border border-[#E5DFFF] aspect-[4/3] flex items-center justify-center shadow-inner">
                <img
                  src={ABOUT_LAPTOP_IMAGE}
                  alt="Purple AI programming laptop illustration"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-3 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-md bg-[#542BC5] text-white text-[11px] font-bold shadow-md"
                >
                  AI
                </span>
                <span
                  aria-hidden="true"
                  className="absolute top-12 left-3 px-2.5 py-0.5 rounded-md bg-white/95 text-[#302078] border border-[#D8C9FF] text-[10px] font-bold shadow-sm"
                >
                  Python
                </span>
                <span
                  aria-hidden="true"
                  className="absolute top-12 right-3 px-2.5 py-0.5 rounded-md bg-white/95 text-[#542BC5] border border-[#D8C9FF] text-[10px] font-bold shadow-sm"
                >
                  ML
                </span>
              </div>

              {/* Compact Profile Badge */}
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-[#F7F3FF] border border-[#E5DFFF]">
                <img
                  src={PROFILE_PHOTO_PATH}
                  alt={PROFILE.fullName}
                  className="w-12 h-12 rounded-xl object-cover object-top bg-white border border-[#D8C9FF] shrink-0"
                />
                <div className="min-w-0">
                  <p className="font-display text-sm font-bold text-[#17142F] truncate">
                    {PROFILE.fullName}
                  </p>
                  <p className="text-xs font-medium text-[#542BC5] truncate">
                    {PROFILE.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Bio, Education & Objective */}
            <div>
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-[#542BC5] to-[#7D56F3] text-white inline-flex items-center justify-center shadow-sm shrink-0"
                >
                  <User className="w-5 h-5" />
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#17142F] tracking-tight">
                  About Me
                </h2>
              </div>

              <p className="mt-4 text-sm sm:text-base text-[#302078]/85 leading-relaxed">
                {PROFILE.aboutBio}
              </p>

              {/* Education Information */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.degree}
                    className="p-4 rounded-2xl bg-[#F7F3FF]/90 border border-[#E6DCFF] space-y-1"
                  >
                    <div className="flex items-center gap-2 text-[#542BC5]">
                      <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span className="text-[11px] font-bold uppercase tracking-wider">
                        {edu.period}
                      </span>
                    </div>
                    <h3 className="font-display text-sm font-bold text-[#17142F] leading-snug">
                      {edu.degree}
                    </h3>
                    <p className="text-xs text-[#463D6E] leading-relaxed">{edu.institution}</p>
                    {edu.grade && (
                      <p className="text-xs font-semibold text-[#542BC5] pt-0.5">{edu.grade}</p>
                    )}
                  </div>
                ))}
              </div>

              {/* Career Objective + CTA */}
              <div className="mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 rounded-2xl bg-[#EFE7FF]/65 border border-[#E2D6FF]">
                <div className="flex items-start gap-2.5">
                  <Target className="w-4 h-4 text-[#542BC5] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-xs sm:text-sm font-medium text-[#302078]">
                    <span className="font-bold text-[#17142F]">Career Objective:</span>{' '}
                    {PROFILE.seekingRole}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onKnowMore}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#542BC5] to-[#6E44E8] text-white text-xs sm:text-sm font-semibold shadow-sm hover:brightness-105 transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#542BC5]"
                >
                  View Full CV
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Block: ZIGZAG TIMELINE */}
        <div className="pt-2">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-[#E5DFFF] text-xs font-bold uppercase tracking-wider text-[#542BC5] shadow-2xs">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              Personal &amp; Academic Roadmap
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#17142F] tracking-tight mt-3">
              MY JOURNEY &mdash; FROM LEARNING TO BUILDING INTELLIGENT SOLUTIONS
            </h3>
          </div>

          {/* Zigzag Timeline Container */}
          <div className="relative max-w-5xl mx-auto">
            {/* Vertical Connecting Purple Line (Left rail on mobile, Center spine on desktop) */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-5 md:left-1/2 md:-translate-x-1/2 w-[3px] rounded-full bg-gradient-to-b from-[#542BC5] via-[#7D56F3] to-[#B49AFB] shadow-[0_0_16px_rgba(84,43,197,0.35)]"
            />

            <div className="space-y-8 md:space-y-10">
              {JOURNEY_MILESTONES.map((milestone, idx) => {
                const isLeft = idx % 2 === 0;

                return (
                  <div
                    key={milestone.step}
                    className="relative grid grid-cols-1 md:grid-cols-2 items-center gap-4 md:gap-0"
                  >
                    {/* Glowing Circular Milestone Indicator on Spine */}
                    <motion.div
                      initial={{ scale: 0.7, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.35 }}
                      className="absolute left-5 md:left-1/2 -translate-x-1/2 z-10 w-10 h-10 rounded-full bg-gradient-to-br from-[#542BC5] to-[#7D56F3] text-white font-mono text-xs font-bold flex items-center justify-center border-4 border-[#F3EDFF] shadow-[0_0_20px_rgba(84,43,197,0.55)]"
                    >
                      {milestone.step}
                    </motion.div>

                    {/* Horizontal Connector Stem on Desktop */}
                    <span
                      aria-hidden="true"
                      className={`hidden md:block absolute top-1/2 -translate-y-1/2 h-[2px] w-10 bg-gradient-to-r from-[#542BC5] to-[#B49AFB] ${
                        isLeft ? 'right-1/2 mr-5' : 'left-1/2 ml-5'
                      }`}
                    />

                    {/* Card Column (Alternates Left and Right on Desktop) */}
                    <motion.div
                      initial={{ opacity: 0, x: isLeft ? -36 : 36 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.45, ease: 'easeOut' }}
                      className={`pl-14 md:pl-0 ${
                        isLeft
                          ? 'md:col-start-1 md:pr-14'
                          : 'md:col-start-2 md:pl-14'
                      }`}
                    >
                      <div className="bg-white/90 backdrop-blur-md border border-white hover:border-[#B49AFB] rounded-2xl p-5 sm:p-6 shadow-[0_12px_32px_-12px_rgba(48,32,120,0.16)] hover:shadow-[0_18px_38px_-12px_rgba(84,43,197,0.25)] transition-all">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <span className="font-mono text-xs font-bold text-[#542BC5]">
                            {milestone.step} &mdash; {milestone.tag}
                          </span>
                        </div>

                        <h4 className="font-display text-lg font-bold text-[#17142F]">
                          {milestone.title}
                        </h4>

                        {milestone.subtitle && (
                          <p className="text-xs sm:text-sm font-semibold text-[#542BC5] mt-1">
                            {milestone.subtitle}
                          </p>
                        )}

                        <ul className="mt-2.5 space-y-1">
                          {milestone.details.map((line) => (
                            <li
                              key={line}
                              className="text-xs sm:text-sm text-[#463D6E] leading-relaxed"
                            >
                              {line}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
