import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Github, Linkedin, Instagram, Send, CheckCircle2, ArrowUpRight } from 'lucide-react';

const EMAIL = 'haswinsinghak@gmail.com';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Full-Stack Web Application',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [mailtoUrl, setMailtoUrl] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[Portfolio Inquiry] ${formData.projectType} — ${formData.name}`
    );
    const body = encodeURIComponent(
      `Hi Haswin,\n\nName: ${formData.name}\nEmail: ${formData.email}\nProject Type: ${formData.projectType}\n\nMessage:\n${formData.message}\n`
    );
    const href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setMailtoUrl(href);
    setSubmitted(true);

    // Trigger user's email client so transmission works natively on static hosting
    window.location.href = href;
  };

  return (
    <section id="contact" className="section-padding relative overflow-x-clip bg-[var(--bg-secondary)]/55">
      <div className="absolute inset-x-0 top-0 vice-divider" aria-hidden="true" />
      <div className="container-custom relative z-10">
        <div className="relative rounded-3xl p-[1px] bg-gradient-to-br from-[#FFE066]/75 via-[#FF8A2B]/65 to-[#FF2E7E]/75 shadow-[0_32px_90px_rgba(8,2,18,0.62)]">
          <div className="relative rounded-[23px] overflow-hidden bg-[var(--bg-card)] p-6 sm:p-10 lg:p-12">
            {/* Ambient GTA 6 Sunset Glows */}
            <div
              className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#FF8A2B]/18 blur-3xl pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#FF2E7E]/18 blur-3xl pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Column: Direct Details, Open For & Socials */}
              <motion.div
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="lg:col-span-5 flex flex-col gap-6"
              >
                <div>
                  <span className="section-eyebrow block mb-2">DIRECT TRANSMISSION // 09</span>
                  <h2 className="heading-2 mb-3">
                    Let&apos;s Create Something <span className="gta-gradient-text">Unforgettable.</span>
                  </h2>
                  <p className="text-[var(--text-secondary)] text-sm sm:text-base leading-relaxed">
                    I&apos;m always interested in building meaningful products, collaborating on technical ideas, and exploring opportunities where I can grow as a software developer.
                  </p>
                </div>

                {/* Real Contact Info */}
                <div className="space-y-3.5 pt-2 border-t border-[var(--border-color)]">
                  <a
                    href={`mailto:${EMAIL}`}
                    className="flex items-center gap-3.5 p-3 rounded-xl bg-[var(--pill-bg)] border border-[var(--border-color)] hover:border-sunset-orange/60 transition-colors group"
                  >
                    <span className="w-10 h-10 rounded-lg bg-sunset-orange/15 text-sunset-orange flex items-center justify-center shrink-0">
                      <Mail size={18} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <span className="font-label text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)] block">
                        Email
                      </span>
                      <span className="text-sm sm:text-base font-semibold text-[var(--text-primary)] group-hover:text-sunset-orange transition-colors break-all">
                        {EMAIL}
                      </span>
                    </div>
                  </a>

                  <a
                    href="tel:+918838048371"
                    className="flex items-center gap-3.5 p-3 rounded-xl bg-[var(--pill-bg)] border border-[var(--border-color)] hover:border-electric-cyan/60 transition-colors group"
                  >
                    <span className="w-10 h-10 rounded-lg bg-electric-cyan/15 text-[var(--accent-cyan)] flex items-center justify-center shrink-0">
                      <Phone size={18} aria-hidden="true" />
                    </span>
                    <div>
                      <span className="font-label text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)] block">
                        Phone
                      </span>
                      <span className="text-sm sm:text-base font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-cyan)] transition-colors tabular-nums">
                        +91 88380 48371
                      </span>
                    </div>
                  </a>

                  <div className="flex items-center gap-3.5 p-3 rounded-xl bg-[var(--pill-bg)] border border-[var(--border-color)]">
                    <span className="w-10 h-10 rounded-lg bg-coral-pink/15 text-coral-pink flex items-center justify-center shrink-0">
                      <MapPin size={18} aria-hidden="true" />
                    </span>
                    <div>
                      <span className="font-label text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)] block">
                        Location
                      </span>
                      <span className="text-sm sm:text-base font-semibold text-[var(--text-primary)]">
                        Chennai, Tamil Nadu, India
                      </span>
                    </div>
                  </div>
                </div>

                {/* Open For Chips */}
                <div>
                  <span className="font-label text-[11px] uppercase tracking-[0.16em] text-[var(--accent-cyan)] block mb-2.5">
                    I&apos;m Open For
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Placement Opportunities',
                      'Software Development Roles',
                      'Internships',
                      'Freelance Projects',
                      'Technical Collaborations',
                    ].map((item) => (
                      <span
                        key={item}
                        className="text-xs font-medium px-2.5 py-1 rounded-full bg-[var(--pill-bg)] border border-[var(--border-color)] text-[var(--text-secondary)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Existing Social Links */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="https://github.com/Haswinsingh"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[var(--pill-bg)] border border-[var(--border-color)] hover:border-electric-cyan/70 text-[var(--text-primary)] hover:text-electric-cyan font-label text-xs transition-colors"
                  >
                    <Github size={15} aria-hidden="true" /> GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/haswin-singh-a-k-33266a328"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[var(--pill-bg)] border border-[var(--border-color)] hover:border-electric-cyan/70 text-[var(--text-primary)] hover:text-electric-cyan font-label text-xs transition-colors"
                  >
                    <Linkedin size={15} aria-hidden="true" /> LinkedIn
                  </a>
                  <a
                    href="https://www.instagram.com/_haswin_812_"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[var(--pill-bg)] border border-[var(--border-color)] hover:border-coral-pink/70 text-[var(--text-primary)] hover:text-coral-pink font-label text-xs transition-colors"
                  >
                    <Instagram size={15} aria-hidden="true" /> Instagram
                  </a>
                </div>
              </motion.div>

              {/* Right Column: Cinematic Contact Form */}
              <motion.form
                onSubmit={handleSubmit}
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="lg:col-span-7 bg-[var(--bg-primary)]/75 backdrop-blur-md border border-[var(--border-color)] rounded-2xl p-6 sm:p-8 flex flex-col gap-5"
                aria-label="Project inquiry form"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <label className="flex flex-col gap-2">
                    <span className="font-label text-xs uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                      Name
                    </span>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      autoComplete="name"
                      className="w-full rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-electric-cyan focus:ring-1 focus:ring-electric-cyan focus:outline-none transition-colors"
                    />
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="font-label text-xs uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                      Email
                    </span>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      autoComplete="email"
                      className="w-full rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-electric-cyan focus:ring-1 focus:ring-electric-cyan focus:outline-none transition-colors"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-2">
                  <span className="font-label text-xs uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                    Project Type
                  </span>
                  <select
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] px-4 py-3 text-sm text-[var(--text-primary)] focus:border-electric-cyan focus:ring-1 focus:ring-electric-cyan focus:outline-none transition-colors"
                  >
                    <option value="Full-Stack Web Application">Full-Stack Web Application</option>
                    <option value="UI/UX Design & Interface">UI/UX Design &amp; Interface</option>
                    <option value="Embedded / IoT Prototype">Embedded / IoT Prototype</option>
                    <option value="Internship / Placement Opportunity">Internship / Placement Opportunity</option>
                    <option value="Technical Collaboration">Technical Collaboration</option>
                  </select>
                </label>

                <label className="flex flex-col gap-2">
                  <span className="font-label text-xs uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                    Message
                  </span>
                  <textarea
                    name="message"
                    rows="4"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your idea, timeline, or opportunity..."
                    className="w-full rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-electric-cyan focus:ring-1 focus:ring-electric-cyan focus:outline-none transition-colors resize-y"
                  />
                </label>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="btn-primary w-full sm:w-auto px-8 py-3.5 text-sm"
                  >
                    <Send size={16} aria-hidden="true" />
                    START A PROJECT
                  </button>

                  <a
                    href={`mailto:${EMAIL}?subject=Hire%20Me`}
                    className="inline-flex items-center justify-center sm:justify-start gap-1.5 font-label text-xs uppercase tracking-[0.14em] text-[var(--accent-cyan)] hover:text-sunset-orange transition-colors"
                  >
                    Direct Email
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>

                {submitted && (
                  <div
                    role="status"
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5 rounded-lg bg-electric-cyan/10 border border-electric-cyan/40 text-xs text-[var(--text-primary)]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <CheckCircle2 size={16} className="text-electric-cyan shrink-0" aria-hidden="true" />
                      Opening your email client with your message ready to send to {EMAIL}.
                    </span>
                    {mailtoUrl && (
                      <a
                        href={mailtoUrl}
                        className="font-label uppercase tracking-wider text-electric-cyan hover:underline shrink-0"
                      >
                        Retry Open
                      </a>
                    )}
                  </div>
                )}
              </motion.form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
