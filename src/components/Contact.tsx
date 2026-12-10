import { useState, type FormEvent } from 'react';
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
} from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';

interface ContactProps {
  onOpenContactModal: () => void;
}

export default function Contact({ onOpenContactModal }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errorText, setErrorText] = useState('');
  const [submittedPayload, setSubmittedPayload] = useState<{
    name: string;
    email: string;
    subject: string;
    message: string;
  } | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'message' | null>(null);

  const handleCopy = async (text: string, field: 'email' | 'message') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard fallback ignored silently
    }
  };

  const buildMailtoHref = (payload: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }) => {
    const mailSubject = encodeURIComponent(
      payload.subject.trim() || `Portfolio Direct Message from ${payload.name}`
    );
    const mailBody = encodeURIComponent(
      `Hi Sanika,\n\n${payload.message.trim()}\n\nBest regards,\n${payload.name.trim()}\nEmail: ${payload.email.trim()}`
    );
    return `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorText('Please enter your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorText('Please enter a valid email address.');
      return;
    }

    setErrorText('');
    const payload = {
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
    };
    setSubmittedPayload(payload);

    // Open visitor's mail client via anchor click while preserving instant visual confirmation
    const anchor = document.createElement('a');
    anchor.href = buildMailtoHref(payload);
    anchor.click();
  };

  const handleReset = () => {
    setSubmittedPayload(null);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setErrorText('');
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-20 bg-white/55 backdrop-blur-xs border-t border-white/80"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.45 }}
          className="max-w-5xl mx-auto bg-white/90 backdrop-blur-md border border-white rounded-[28px] p-6 sm:p-10 shadow-[0_16px_44px_-14px_rgba(48,32,120,0.16)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-[0.92fr_1.08fr] gap-8 lg:gap-10 items-start">
            {/* Left Side: Connection Channels & Direct Info */}
            <div>
              <div className="inline-flex items-center gap-2.5">
                <Send className="w-5 h-5 text-[#542BC5]" aria-hidden="true" />
                <h2 className="font-display text-3xl font-bold text-[#17142F] tracking-tight">
                  Let&apos;s Connect
                </h2>
              </div>

              <p className="mt-3 text-sm sm:text-base text-[#463D6E] leading-relaxed">
                Feel free to reach out for collaboration and opportunities! {PROFILE.seekingRole}
              </p>

              {/* Direct Contact Info Cards */}
              <div className="mt-6 space-y-3">
                <div className="p-3.5 rounded-2xl bg-[#F7F3FF] border border-[#E5DFFF] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-9 h-9 rounded-xl bg-[#542BC5] text-white flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#542BC5]">
                        Email
                      </p>
                      <p className="text-sm font-semibold text-[#17142F] truncate">
                        {PROFILE.email}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.email, 'email')}
                    className="px-3 py-1.5 rounded-lg bg-white border border-[#E5DFFF] hover:border-[#542BC5] text-xs font-semibold text-[#302078] inline-flex items-center gap-1 shrink-0 cursor-pointer"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#542BC5]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#F7F3FF] border border-[#E5DFFF] flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-[#302078] text-white flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#542BC5]">
                      Phone
                    </p>
                    <p className="text-sm font-semibold text-[#17142F]">{PROFILE.phone}</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#F7F3FF] border border-[#E5DFFF] flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-white border border-[#D8C9FF] text-[#542BC5] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#542BC5]">
                      Location
                    </p>
                    <p className="text-sm font-semibold text-[#17142F]">{PROFILE.location}</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  title="GitHub — github.com/sanikaDSA"
                  className="w-10 h-10 rounded-full bg-[#302078] hover:bg-[#542BC5] text-white flex items-center justify-center transition-all hover:scale-105 shadow-xs focus-visible:outline-2 focus-visible:outline-[#542BC5]"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  title="LinkedIn — linkedin.com/in/sanika-gurav20"
                  className="w-10 h-10 rounded-full bg-[#302078] hover:bg-[#542BC5] text-white flex items-center justify-center transition-all hover:scale-105 shadow-xs focus-visible:outline-2 focus-visible:outline-[#542BC5]"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Send email"
                  title={`Email — ${PROFILE.email}`}
                  className="w-10 h-10 rounded-full bg-[#302078] hover:bg-[#542BC5] text-white flex items-center justify-center transition-all hover:scale-105 shadow-xs focus-visible:outline-2 focus-visible:outline-[#542BC5]"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onOpenContactModal}
                  aria-label="Open full contact details"
                  title="Quick Contact Details"
                  className="w-10 h-10 rounded-full bg-[#302078] hover:bg-[#542BC5] text-white flex items-center justify-center transition-all hover:scale-105 shadow-xs cursor-pointer focus-visible:outline-2 focus-visible:outline-[#542BC5]"
                >
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right Side: Direct Connect Message Form */}
            <div className="bg-[#FAF7FF] border border-[#E5DFFF] rounded-3xl p-5 sm:p-7">
              <h3 className="font-display text-xl font-bold text-[#17142F]">
                Send a Direct Message
              </h3>
              <p className="text-xs sm:text-sm text-[#463D6E] mt-1">
                Write your message directly below to connect with {PROFILE.name}.
              </p>

              {submittedPayload ? (
                <div className="mt-5 p-5 rounded-2xl bg-white border border-[#D8C9FF] space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-[#542BC5] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="font-display text-base font-bold text-[#17142F]">
                        Message Ready to Send
                      </h4>
                      <p className="text-xs sm:text-sm text-[#463D6E] mt-1 leading-relaxed">
                        Thank you, <span className="font-semibold text-[#17142F]">{submittedPayload.name}</span>. Your message for{' '}
                        <span className="font-semibold text-[#542BC5]">{PROFILE.email}</span> has been prepared.
                      </p>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#F7F3FF] border border-[#E5DFFF] text-xs text-[#302078] space-y-1">
                    {submittedPayload.subject && (
                      <p>
                        <span className="font-semibold">Subject:</span> {submittedPayload.subject}
                      </p>
                    )}
                    <p className="whitespace-pre-wrap leading-relaxed">
                      {submittedPayload.message}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={buildMailtoHref(submittedPayload)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#542BC5] to-[#6E44E8] text-white text-xs font-semibold shadow-sm hover:brightness-105 transition-all"
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      Open Email App
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          `To: ${PROFILE.email}\nSubject: ${submittedPayload.subject || 'Direct Message'}\nFrom: ${submittedPayload.name} (${submittedPayload.email})\n\n${submittedPayload.message}`,
                          'message'
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#E5DFFF] hover:border-[#542BC5] text-xs font-semibold text-[#302078] transition-colors cursor-pointer"
                    >
                      {copiedField === 'message' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#542BC5]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy Message
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-4 py-2 rounded-full text-xs font-semibold text-[#542BC5] hover:bg-[#F3EDFF] transition-colors cursor-pointer"
                    >
                      Send Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-3.5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#302078] mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your name"
                        required
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E5DFFF] focus:border-[#542BC5] focus:outline-none text-sm text-[#17142F] placeholder:text-[#463D6E]/55"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[#302078] mb-1.5"
                      >
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        required
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E5DFFF] focus:border-[#542BC5] focus:outline-none text-sm text-[#17142F] placeholder:text-[#463D6E]/55"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold text-[#302078] mb-1.5"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Internship, Collaboration, or Project Inquiry"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E5DFFF] focus:border-[#542BC5] focus:outline-none text-sm text-[#17142F] placeholder:text-[#463D6E]/55"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#302078] mb-1.5"
                    >
                      Direct Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your message here..."
                      required
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E5DFFF] focus:border-[#542BC5] focus:outline-none text-sm text-[#17142F] placeholder:text-[#463D6E]/55 resize-y"
                    />
                  </div>

                  {errorText && (
                    <p role="alert" className="text-xs font-semibold text-[#542BC5]">
                      {errorText}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3 px-5 rounded-full bg-gradient-to-r from-[#542BC5] to-[#6E44E8] text-white text-sm font-semibold shadow-[0_10px_24px_-6px_rgba(84,43,197,0.55)] hover:brightness-105 transition-all inline-flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#542BC5]"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    Send Direct Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
