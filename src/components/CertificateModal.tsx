import { useEffect } from 'react';
import { Download, ExternalLink, ShieldCheck, X } from 'lucide-react';
import type { CertificationItem } from '../data/portfolioData';

interface CertificateModalProps {
  certificate: CertificationItem | null;
  onClose: () => void;
}

export default function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  useEffect(() => {
    if (!certificate) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [certificate, onClose]);

  if (!certificate || !certificate.certificatePdf) return null;

  const pdfViewerSrc = `${certificate.certificatePdf}#page=1&view=FitH`;
  const downloadFilename = `Sanika_Gurav_${certificate.issuer}_${certificate.title}_Certificate.pdf`.replace(
    /\s+/g,
    '_'
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#11102F]/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#E5DFFF] rounded-3xl w-full max-w-4xl h-[88vh] flex flex-col overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="h-1.5 bg-gradient-to-r from-[#542BC5] via-[#7A52E8] to-[#B49AFB]"
          aria-hidden="true"
        />
        <div className="px-6 py-4 border-b border-[#EFE8FF] flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0">
            <h3
              id="certificate-modal-title"
              className="font-display text-lg font-bold text-[#17142F]"
            >
              {certificate.title} &mdash; {certificate.issuer} Certificate
            </h3>
            <p className="text-xs text-[#463D6E] mt-0.5">
              {[certificate.credentialCode, certificate.providerNote, certificate.date]
                .filter(Boolean)
                .join(' · ')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {certificate.verificationUrl && (
              <a
                href={certificate.verificationUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#542BC5] bg-[#F3EDFF] border border-[#D8C9FF] hover:border-[#542BC5] rounded-full transition-colors whitespace-nowrap shrink-0"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Verify Credential
              </a>
            )}
            <a
              href={certificate.certificatePdf}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#302078] border border-[#E5DFFF] hover:border-[#542BC5] rounded-full transition-colors whitespace-nowrap shrink-0"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Open File
            </a>
            <a
              href={certificate.certificatePdf}
              download={downloadFilename}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#542BC5] hover:bg-[#302078] rounded-full transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              Download PDF
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate preview"
              className="w-9 h-9 inline-flex items-center justify-center rounded-xl bg-[#F3EDFF] text-[#302078] hover:text-white hover:bg-[#542BC5] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-[#F3EDFF]">
          <iframe
            src={pdfViewerSrc}
            title={`${certificate.issuer} ${certificate.title} Certificate PDF`}
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
