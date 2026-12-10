import {
  Atom,
  BarChart3,
  Box,
  BrainCircuit,
  Cloud,
  Code2,
  Zap,
} from 'lucide-react';
import { motion } from 'motion/react';
import { SKILL_CARDS, type SkillCardItem } from '../data/portfolioData';

function renderSkillIcon(iconKey: SkillCardItem['iconKey']) {
  const iconClass = 'w-6 h-6 text-[#542BC5]';
  switch (iconKey) {
    case 'brain':
      return <BrainCircuit className={iconClass} aria-hidden="true" />;
    case 'code':
      return <Code2 className={iconClass} aria-hidden="true" />;
    case 'react':
      return <Atom className={iconClass} aria-hidden="true" />;
    case 'analytics':
      return <BarChart3 className={iconClass} aria-hidden="true" />;
    case 'cube':
      return <Box className={iconClass} aria-hidden="true" />;
    case 'cloud':
      return <Cloud className={iconClass} aria-hidden="true" />;
  }
}

export default function Skills() {
  return (
    <section
      id="skills"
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
            <Zap className="w-6 h-6 text-[#542BC5] fill-[#542BC5]" aria-hidden="true" />
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#17142F] tracking-tight">
              My Skills
            </h2>
          </div>
          <p className="mt-2.5 text-sm sm:text-base text-[#463D6E]">
            Core engineering stack across Generative AI, Python systems, frontend development, and spatial simulation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_CARDS.map((skill, idx) => (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              whileHover={{ y: -4, scale: 1.015 }}
              className="bg-white/90 hover:bg-white border border-[#E6DCFF] hover:border-[#B49AFB] rounded-[22px] p-5 sm:p-6 shadow-[0_10px_28px_-12px_rgba(48,32,120,0.14)] hover:shadow-[0_18px_36px_-12px_rgba(84,43,197,0.22)] transition-all flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#F3EDFF] border border-[#E2D6FF] flex items-center justify-center shrink-0 shadow-2xs">
                {renderSkillIcon(skill.iconKey)}
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-lg font-bold text-[#17142F] leading-snug">
                  {skill.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#463D6E] leading-relaxed mt-1.5">
                  {skill.summary}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
