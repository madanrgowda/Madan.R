import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Download, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { downloadPortfolioResume } from './Navbar';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="relative z-20 py-8 pb-14 lg:py-11 lg:pb-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 28, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="modern-card relative overflow-hidden rounded-3xl border border-[#D7DDC9] p-7 sm:p-10 lg:p-14"
        >
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeading
                title="Have an Interesting Project?"
                highlight="Let's Build Something Great."
                description="Open to discussing Senior Power Platform, Full Stack Engineering, Cloud Architecture, and high-impact technical opportunities."
              />

              <div className="mt-8 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#D7DDC9] bg-[#FDFBF6] px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EBEDDE] text-[#2E5B30]">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#545A4B]">
                        Direct Email
                      </p>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="text-sm font-bold text-[#202D1F] hover:text-[#2E5B30]"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="btn-modern-secondary inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#2E5B30]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#2E5B30]" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-modern-secondary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold"
                  >
                    <img src="/icons/linkedin.png" alt="LinkedIn" className="h-4 w-4 object-contain" />
                    LinkedIn
                  </a>

                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-modern-secondary inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold"
                  >
                    <img src="/icons/github.png" alt="GitHub" className="h-4 w-4 object-contain" />
                    GitHub
                  </a>

                  <button
                    type="button"
                    onClick={downloadPortfolioResume}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#D7DDC9] bg-[#EBEDDE] px-5 py-2.5 text-xs font-bold text-[#202D1F] transition-all hover:-translate-y-0.5 hover:bg-[#D7DDC9]"
                  >
                    <Download className="h-4 w-4 text-[#2E5B30]" />
                    Download Resume
                  </button>
                </div>
              </div>
            </div>

            <motion.form
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45 }}
              onSubmit={handleSubmit}
              className="space-y-4 rounded-2xl border border-[#E6E3D8] bg-[#FDFBF6] p-6 sm:p-7 lg:col-span-6"
            >
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#202D1F]"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Alex Morgan"
                  className="w-full rounded-xl border border-[#D7DDC9] bg-white px-4 py-3 text-sm text-[#202D1F] placeholder-[#545A4B]/55 transition-colors focus:border-[#2E5B30] focus:ring-2 focus:ring-[#2E5B30]/15 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#202D1F]"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="alex@company.com"
                  className="w-full rounded-xl border border-[#D7DDC9] bg-white px-4 py-3 text-sm text-[#202D1F] placeholder-[#545A4B]/55 transition-colors focus:border-[#2E5B30] focus:ring-2 focus:ring-[#2E5B30]/15 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#202D1F]"
                >
                  Project or Opportunity Details
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about the architecture, role, or engineering challenge..."
                  className="w-full resize-none rounded-xl border border-[#D7DDC9] bg-white px-4 py-3 text-sm text-[#202D1F] placeholder-[#545A4B]/55 transition-colors focus:border-[#2E5B30] focus:ring-2 focus:ring-[#2E5B30]/15 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="btn-modern-primary inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold"
              >
                Send Message
                <Send className="h-4 w-4" />
              </button>

              {submitted && (
                <p
                  role="status"
                  aria-live="polite"
                  className="rounded-xl border border-[#D7DDC9] bg-[#EBEDDE] px-3.5 py-2.5 text-center text-xs font-semibold text-[#202D1F]"
                >
                  Thank you! Your message has been captured — feel free to also reach out directly at{' '}
                  {PROFILE.email}.
                </p>
              )}
            </motion.form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
