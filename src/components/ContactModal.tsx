import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errorText, setErrorText] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const copyText = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard fallback ignored silently
    }
  };

  const buildMailtoHref = () => {
    const mailSubject = encodeURIComponent(
      `Direct Connect Message from ${senderName.trim() || 'Portfolio Visitor'}`
    );
    const mailBody = encodeURIComponent(
      `Hi Sanika,\n\n${message.trim()}\n\nFrom: ${senderName.trim()}\nEmail: ${senderEmail.trim()}`
    );
    return `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  const handleDirectSend = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      setErrorText('Please complete your name, email, and message.');
      return;
    }
    setErrorText('');
    setSent(true);
    const anchor = document.createElement('a');
    anchor.href = buildMailtoHref();
    anchor.click();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#11102F]/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#E5DFFF] rounded-3xl w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="h-1.5 w-full bg-gradient-to-r from-[#542BC5] via-[#7A52E8] to-[#B49AFB]"
          aria-hidden="true"
        />

        <div className="p-6 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3
                id="contact-modal-title"
                className="font-display text-2xl font-bold text-[#17142F]"
              >
                Connect with {PROFILE.name}
              </h3>
              <p className="text-sm text-[#463D6E] mt-1">{PROFILE.seekingRole}</p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close contact dialog"
              className="w-9 h-9 rounded-xl bg-[#F3EDFF] text-[#302078] hover:bg-[#542BC5] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Email */}
            <div className="flex items-center justify-between gap-2 p-3 rounded-2xl bg-[#F7F3FF] border border-[#E5DFFF]">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-8 h-8 rounded-xl bg-[#542BC5] text-white flex items-center justify-center shrink-0">
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#542BC5]">
                    Email
                  </p>
                  <p className="text-xs font-semibold text-[#17142F] truncate">{PROFILE.email}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyText(PROFILE.email, 'email')}
                className="px-2.5 py-1 rounded-lg bg-white border border-[#E5DFFF] hover:border-[#542BC5] text-[11px] font-semibold text-[#302078] inline-flex items-center gap-1 shrink-0 cursor-pointer"
              >
                {copiedField === 'email' ? (
                  <Check className="w-3 h-3 text-[#542BC5]" />
                ) : (
                  <Copy className="w-3 h-3" />
                )}
              </button>
            </div>

            {/* Phone */}
            <div className="flex items-center justify-between gap-2 p-3 rounded-2xl bg-[#F7F3FF] border border-[#E5DFFF]">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-8 h-8 rounded-xl bg-[#302078] text-white flex items-center justify-center shrink-0">
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#542BC5]">
                    Phone
                  </p>
                  <p className="text-xs font-semibold text-[#17142F] truncate">{PROFILE.phone}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyText(PROFILE.phone, 'phone')}
                className="px-2.5 py-1 rounded-lg bg-white border border-[#E5DFFF] hover:border-[#542BC5] text-[11px] font-semibold text-[#302078] inline-flex items-center gap-1 shrink-0 cursor-pointer"
              >
                {copiedField === 'phone' ? (
                  <Check className="w-3 h-3 text-[#542BC5]" />
                ) : (
                  <Copy className="w-3 h-3" />
                )}
              </button>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-[#F7F3FF] border border-[#E5DFFF] text-xs font-semibold text-[#17142F]">
            <MapPin className="w-4 h-4 text-[#542BC5] shrink-0" aria-hidden="true" />
            <span>{PROFILE.location}</span>
          </div>

          {/* Direct Message Form inside Modal */}
          <div className="mt-5 pt-5 border-t border-[#EFE8FF]">
            <h4 className="font-display text-base font-bold text-[#17142F]">
              Send Direct Message
            </h4>

            {sent ? (
              <div className="mt-3 p-4 rounded-2xl bg-[#F7F3FF] border border-[#D8C9FF] space-y-3">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#17142F]">
                  <CheckCircle2 className="w-5 h-5 text-[#542BC5]" aria-hidden="true" />
                  <span>Ready to send to {PROFILE.email}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#542BC5] text-white text-xs font-semibold"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Open Email App
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setMessage('');
                    }}
                    className="px-4 py-2 rounded-full bg-white border border-[#E5DFFF] text-xs font-semibold text-[#302078] cursor-pointer"
                  >
                    Write Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleDirectSend} className="mt-3 space-y-3" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7FF] border border-[#E5DFFF] focus:border-[#542BC5] focus:outline-none text-sm text-[#17142F]"
                  />
                  <input
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="Your Email"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7FF] border border-[#E5DFFF] focus:border-[#542BC5] focus:outline-none text-sm text-[#17142F]"
                  />
                </div>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7FF] border border-[#E5DFFF] focus:border-[#542BC5] focus:outline-none text-sm text-[#17142F] resize-none"
                />
                {errorText && (
                  <p role="alert" className="text-xs font-semibold text-[#542BC5]">
                    {errorText}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex items-center gap-2">
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F3EDFF] hover:bg-[#542BC5] text-[#302078] hover:text-white text-xs font-semibold transition-colors"
                    >
                      <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                      LinkedIn
                    </a>
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F3EDFF] hover:bg-[#542BC5] text-[#302078] hover:text-white text-xs font-semibold transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" aria-hidden="true" />
                      GitHub
                    </a>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#542BC5] to-[#6E44E8] text-white text-xs sm:text-sm font-semibold shadow-md hover:brightness-105 transition-all cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                    Send Message
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
