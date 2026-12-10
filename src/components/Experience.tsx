import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { EXPERIENCE } from '../data/portfolioData';

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-16 sm:py-20 bg-white/55 backdrop-blur-xs border-y border-white/80"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <div className="inline-flex items-center justify-center gap-2.5">
            <Briefcase className="w-6 h-6 text-[#542BC5]" aria-hidden="true" />
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#17142F] tracking-tight">
              Experience
            </h2>
          </div>
          <p className="mt-2.5 text-sm sm:text-base text-[#463D6E]">
            Industry internship experience building practical Speech AI, Generative AI, and Digital Twin systems.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-4xl mx-auto bg-white/90 backdrop-blur-md border border-white rounded-[26px] p-6 sm:p-8 lg:p-10 shadow-[0_16px_42px_-14px_rgba(48,32,120,0.14)]"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#EFE8FF]">
            <div>
              <h3 className="font-display text-2xl font-bold text-[#17142F]">
                {EXPERIENCE.title} &ndash;{' '}
                <span className="text-[#542BC5]">{EXPERIENCE.company}</span>
              </h3>
              <p className="text-sm text-[#463D6E] mt-2 leading-relaxed max-w-2xl">
                {EXPERIENCE.overview}
              </p>
            </div>

            <div className="flex flex-col sm:items-end gap-1.5 shrink-0">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F3EDFF] border border-[#E2D6FF] text-xs font-semibold text-[#542BC5]">
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                {EXPERIENCE.period}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#463D6E]">
                <MapPin className="w-3.5 h-3.5 text-[#542BC5]" aria-hidden="true" />
                {EXPERIENCE.location}
              </span>
            </div>
          </div>

          <ul className="mt-6 space-y-3">
            {EXPERIENCE.highlights.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle2
                  className="w-5 h-5 text-[#542BC5] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="text-sm sm:text-[15px] text-[#302078]/90 leading-relaxed">
                  {item}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-7 pt-5 border-t border-[#EFE8FF] flex flex-wrap gap-2">
            {EXPERIENCE.stack.map((tech) => (
              <span
                key={tech}
                className="px-3.5 py-1.5 rounded-full bg-[#F7F3FF] border border-[#E5DFFF] text-xs font-semibold text-[#302078]"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
