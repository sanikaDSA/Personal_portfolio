import { Award, CheckCircle2, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { CERTIFICATIONS, type CertificationItem } from '../data/portfolioData';

interface CertificationsProps {
  onSelectCertificate: (cert: CertificationItem) => void;
}

export default function Certifications({ onSelectCertificate }: CertificationsProps) {
  return (
    <section id="certifications" className="py-16 sm:py-20 bg-[#F3EDFF]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <div className="inline-flex items-center justify-center gap-2.5">
            <Award className="w-6 h-6 text-[#542BC5]" aria-hidden="true" />
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#17142F] tracking-tight">
              Certifications
            </h2>
          </div>
          <p className="mt-2.5 text-sm sm:text-base text-[#463D6E]">
            Verified credentials across Python development, cybersecurity, Generative AI, and data analytics.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CERTIFICATIONS.map((cert, idx) => {
            const hasPdf = Boolean(cert.certificatePdf);
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                className="bg-white/90 hover:bg-white border border-white hover:border-[#B49AFB] rounded-[22px] p-6 shadow-[0_12px_30px_-12px_rgba(48,32,120,0.14)] flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="w-10 h-10 rounded-xl bg-[#F3EDFF] border border-[#E2D6FF] text-[#542BC5] inline-flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#542BC5]">
                      {cert.issuer}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#17142F] leading-snug">
                    {cert.label}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#463D6E] mt-2 leading-relaxed">
                    {cert.detail}
                  </p>
                </div>

                {hasPdf ? (
                  <button
                    type="button"
                    onClick={() => onSelectCertificate(cert)}
                    className="mt-5 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#542BC5] hover:bg-[#302078] text-white text-xs font-semibold transition-colors cursor-pointer self-start"
                  >
                    View Certificate
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                ) : (
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#542BC5]">
                    Verified Credential
                  </span>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
