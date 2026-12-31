import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Mail, Phone, Github, Linkedin, Instagram, Send, Download, Copy, Check, ArrowUpRight } from 'lucide-react';
import { profileConfig } from '../data/profile';

const Contact = () => {
  const prefersReduced = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    let success = false;
    try {
      await navigator.clipboard.writeText(profileConfig.email);
      success = true;
    } catch {
      try {
        const ta = document.createElement('textarea');
        ta.value = profileConfig.email;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        success = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch {
        success = false;
      }
    }
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2800);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Portfolio] Message from ${formData.name}`);
    const body = encodeURIComponent(
      `Hi Haswin,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}\n`
    );
    setSubmitted(true);
    window.location.href = `mailto:${profileConfig.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="section-padding relative overflow-x-clip">
      <div className="absolute inset-x-0 top-0 vice-divider" aria-hidden="true" />
      <div className="container-custom relative z-10">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.4 }}
          className="rounded-3xl p-[1px] bg-gradient-to-br from-[#FF7B29]/55 via-[#FF2E7E]/45 to-[#00F0FF]/55 shadow-[0_28px_80px_rgba(3,4,12,0.75)]"
        >
          <div className="rounded-[23px] bg-[#080C1D] p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div>
                <span className="section-eyebrow block mb-2">CONTACT // NEXT STEP</span>
                <h2 id="contact-heading" className="heading-2 mb-4">
                  LET&apos;S BUILD SOMETHING{' '}
                  <span className="coastal-gradient-text">GREAT TOGETHER.</span>
                </h2>
                <p className="text-sm sm:text-base text-[#D4CBE8] leading-relaxed max-w-xl">
                  I&apos;m interested in building meaningful products, collaborating on technical ideas, and exploring opportunities where I can grow as a software developer.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a href={`mailto:${profileConfig.email}`} className="btn-primary">
                  <Send size={15} aria-hidden="true" />
                  Let&apos;s Connect
                </a>

                <a
                  href={`mailto:${profileConfig.email}?subject=Hire%20Me`}
                  className="btn-secondary"
                >
                  Hire Me
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>

                {profileConfig.resumeUrl ? (
                  <a href={profileConfig.resumeUrl} download className="btn-outline">
                    <Download size={15} aria-hidden="true" />
                    Download Resume
                  </a>
                ) : (
                  <p className="inline-flex items-center gap-2 py-2 font-label text-xs text-[#B4ABD0]">
                    <Download size={14} className="text-[#988EB8]" aria-hidden="true" />
                    Resume available on request
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="flex items-center justify-between gap-2 p-3.5 rounded-xl bg-[#0E1124] border border-white/10">
                  <a
                    href={`mailto:${profileConfig.email}`}
                    className="flex items-center gap-3 min-w-0 group"
                  >
                    <Mail size={17} className="text-[#FF7B29] shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <span className="font-label text-[10px] uppercase tracking-wider text-[#988EB8] block">
                        Email
                      </span>
                      <span className="text-xs sm:text-sm text-[#F5F2FF] group-hover:text-[#FF7B29] transition-colors truncate block">
                        {profileConfig.email}
                      </span>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={copied ? 'Email address copied' : 'Copy email address'}
                    className="min-w-[40px] h-10 px-2.5 rounded-lg bg-[#06070D]/70 hover:bg-[#161A36] text-[#D4CBE8] hover:text-[#00F0FF] flex items-center justify-center gap-1 transition-colors shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check size={14} className="text-[#00F0FF]" aria-hidden="true" />
                        <span className="font-label text-[10px] uppercase tracking-wider text-[#00F0FF]">
                          Copied
                        </span>
                      </>
                    ) : (
                      <Copy size={15} aria-hidden="true" />
                    )}
                  </button>
                  <span className="sr-only" role="status" aria-live="polite" aria-atomic="true">
                    {copied ? 'Email address copied to clipboard.' : ''}
                  </span>
                </div>

                <a
                  href={`tel:${profileConfig.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-[#0E1124] border border-white/10 hover:border-[#00F0FF]/45 transition-colors group"
                >
                  <Phone size={17} className="text-[#00F0FF] shrink-0" aria-hidden="true" />
                  <div>
                    <span className="font-label text-[10px] uppercase tracking-wider text-[#988EB8] block">
                      Phone
                    </span>
                    <span className="text-xs sm:text-sm text-[#F5F2FF] group-hover:text-[#00F0FF] transition-colors tabular-nums">
                      {profileConfig.phone}
                    </span>
                  </div>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={profileConfig.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-xl bg-[#0E1124] border border-white/10 hover:border-[#00F0FF]/60 text-xs font-label text-[#D4CBE8] hover:text-[#00F0FF] transition-colors"
                >
                  <Github size={14} aria-hidden="true" /> GitHub
                </a>
                <a
                  href={profileConfig.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-xl bg-[#0E1124] border border-white/10 hover:border-[#00F0FF]/60 text-xs font-label text-[#D4CBE8] hover:text-[#00F0FF] transition-colors"
                >
                  <Linkedin size={14} aria-hidden="true" /> LinkedIn
                </a>
                <a
                  href={`mailto:${profileConfig.email}`}
                  className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-xl bg-[#0E1124] border border-white/10 hover:border-[#FF7B29]/60 text-xs font-label text-[#D4CBE8] hover:text-[#FF7B29] transition-colors"
                >
                  <Mail size={14} aria-hidden="true" /> Email
                </a>
                <a
                  href={profileConfig.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-xl bg-[#0E1124] border border-white/10 hover:border-[#FF2E7E]/60 text-xs font-label text-[#D4CBE8] hover:text-[#FF2E7E] transition-colors"
                >
                  <Instagram size={14} aria-hidden="true" /> Instagram
                </a>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              aria-label="Contact message form"
              className="lg:col-span-5 rounded-2xl bg-[#0E1124]/90 border border-white/10 p-5 sm:p-6 space-y-4"
            >
              <span className="font-label text-xs uppercase tracking-[0.16em] text-[#00F0FF] block">
                Send a Quick Note
              </span>

              <label className="block">
                <span className="font-label text-[11px] uppercase tracking-wider text-[#988EB8] block mb-1.5">
                  Name
                </span>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                  placeholder="Your name"
                  autoComplete="name"
                  className="w-full rounded-xl bg-[#06070D] border border-white/12 px-3.5 py-2.5 text-sm text-[#F5F2FF] placeholder:text-[#9E95BC] focus:border-[#00F0FF]"
                />
              </label>

              <label className="block">
                <span className="font-label text-[11px] uppercase tracking-wider text-[#988EB8] block mb-1.5">
                  Email
                </span>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                  placeholder="you@example.com"
                  autoComplete="email"
                  className="w-full rounded-xl bg-[#06070D] border border-white/12 px-3.5 py-2.5 text-sm text-[#F5F2FF] placeholder:text-[#9E95BC] focus:border-[#00F0FF]"
                />
              </label>

              <label className="block">
                <span className="font-label text-[11px] uppercase tracking-wider text-[#988EB8] block mb-1.5">
                  Message
                </span>
                <textarea
                  rows="3"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
                  placeholder="Share a role, project idea, or collaboration..."
                  className="w-full rounded-xl bg-[#06070D] border border-white/12 px-3.5 py-2.5 text-sm text-[#F5F2FF] placeholder:text-[#9E95BC] focus:border-[#00F0FF] resize-y"
                />
              </label>

              <button type="submit" className="btn-primary w-full py-3 text-xs">
                <Send size={14} aria-hidden="true" />
                Send via Email
              </button>

              <p role="status" className="font-label text-[11px] text-[#00F0FF] min-h-[1rem]">
                {submitted
                  ? `Opening your mail client with your note ready for ${profileConfig.email}.`
                  : ''}
              </p>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
