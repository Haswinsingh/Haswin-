import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Award, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';
import { certifications } from '../data/certifications';
import SectionHeader from './SectionHeader';

import googleLogo from '../assets/logos/google.svg';
import mongodbLogo from '../assets/logos/mongodb.svg';
import ulsaLogo from '../assets/logos/ulsa.svg';
import tataLogo from '../assets/logos/tata.svg';
import awsLogo from '../assets/logos/aws.svg';

const getIssuerLogo = (issuer = '') => {
  const normalized = issuer.toLowerCase();
  if (normalized.includes('google')) return googleLogo;
  if (normalized.includes('mongodb')) return mongodbLogo;
  if (normalized.includes('latino') || normalized.includes('ulsa')) return ulsaLogo;
  if (normalized.includes('tata')) return tataLogo;
  if (normalized.includes('amazon') || normalized.includes('aws')) return awsLogo;
  return null;
};

const getIssuerMark = (issuer = '') => {
  const normalized = issuer.toLowerCase();
  if (normalized.includes('tata')) return 'TATA';
  if (normalized.includes('amazon') || normalized.includes('aws')) return 'AWS';
  return null;
};

const FEATURED_IDS = [15, 16, 5, 6, 4, 13];
const INITIAL_COUNT = 6;

const orderedCertifications = [
  ...FEATURED_IDS.map((id) => certifications.find((c) => c.id === id)).filter(Boolean),
  ...certifications.filter((c) => !FEATURED_IDS.includes(c.id)),
];

const Certifications = () => {
  const prefersReduced = useReducedMotion();
  const [showAll, setShowAll] = useState(false);

  const visibleCerts = showAll
    ? orderedCertifications
    : orderedCertifications.slice(0, INITIAL_COUNT);

  const featuredPair = visibleCerts.slice(0, 2);
  const badgeGrid = visibleCerts.slice(2);

  return (
    <section id="certifications" aria-labelledby="certifications-heading" className="section-padding relative overflow-x-clip">
      <div className="absolute inset-x-0 top-0 vice-divider" aria-hidden="true" />
      <div className="container-custom relative z-10">
        <SectionHeader
          headingId="certifications-heading"
          eyebrow="VERIFIED BADGES // CREDENTIALS"
          titleLead="CERTIFICATES AND"
          titleAccent="CREDENTIALS."
          description="Direct credential badges issued by Google Cloud, MongoDB, and technical organizations."
        />

        {/* Tier 1: Top 2 Featured Credentials */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
          {featuredPair.map((cert, idx) => {
            const logo = getIssuerLogo(cert.issuer);
            const mark = getIssuerMark(cert.issuer);
            return (
              <motion.article
                key={cert.id}
                initial={prefersReduced ? false : { opacity: 0, filter: 'blur(6px)', y: 14 }}
                whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="relative rounded-2xl glass-card border border-[#00F0FF]/25 hover:border-[#FF7B29]/60 transition-colors p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 overflow-hidden group"
              >
                {logo && (
                  <img
                    src={logo}
                    alt={`${cert.issuer} watermark`}
                    loading="lazy"
                    decoding="async"
                    className="absolute -right-4 -bottom-4 w-32 h-32 object-contain opacity-[0.07] group-hover:opacity-[0.13] transition-opacity pointer-events-none"
                  />
                )}
                <div className="flex items-start gap-4 relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-[#06070D]/80 border border-white/12 p-2.5 flex items-center justify-center shrink-0">
                    {logo ? (
                      <img
                        src={logo}
                        alt={`${cert.issuer} logo`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain"
                      />
                    ) : mark ? (
                      <span className="font-display text-lg tracking-wider text-[#FF7B29]">
                        {mark}
                      </span>
                    ) : (
                      <Award size={24} className="text-[#FF7B29]" aria-hidden="true" />
                    )}
                  </div>

                  <div>
                    <span className="font-label text-[10px] uppercase tracking-[0.16em] text-[#00F0FF] block mb-1">
                      FEATURED • {cert.issuer}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-[#F5F2FF] leading-snug mb-1.5">
                      {cert.title}
                    </h3>
                    {cert.date && (
                      <p className="font-label text-xs text-[#988EB8]">
                        Issued {cert.date}
                      </p>
                    )}
                    {cert.credentialId && (
                      <p className="font-label text-[11px] text-[#B4ABD0] mt-1 break-all">
                        ID: {cert.credentialId}
                      </p>
                    )}
                  </div>
                </div>

                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Show credential: ${cert.title} issued by ${cert.issuer} (opens in new tab)`}
                  className="btn-outline shrink-0 self-start sm:self-center text-[11px] min-h-[40px] relative z-10"
                >
                  Show Credential
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              </motion.article>
            );
          })}
        </div>

        {/* Tier 2: Compact Badge Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {badgeGrid.map((cert, idx) => {
            const logo = getIssuerLogo(cert.issuer);
            return (
              <motion.article
                key={cert.id}
                initial={prefersReduced ? false : { opacity: 0, filter: 'blur(6px)', y: 12 }}
                whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.35, delay: Math.min(idx, 5) * 0.04 }}
                className="relative rounded-2xl glass-card border border-white/12 hover:border-[#00F0FF]/50 transition-colors p-5 flex flex-col justify-between gap-4 overflow-hidden group"
              >
                {logo && (
                  <img
                    src={logo}
                    alt={`${cert.issuer} watermark`}
                    loading="lazy"
                    decoding="async"
                    className="absolute -right-4 -bottom-4 w-24 h-24 object-contain opacity-[0.07] group-hover:opacity-[0.13] transition-opacity pointer-events-none"
                  />
                )}

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="font-label text-[10px] uppercase tracking-[0.14em] text-[#00F0FF] font-semibold">
                      {cert.issuer}
                    </span>
                    <Award size={15} className="text-[#FF7B29] shrink-0" aria-hidden="true" />
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-[#F5F2FF] leading-snug mb-2">
                    {cert.title}
                  </h3>

                  {cert.date && (
                    <p className="font-label text-[11px] text-[#988EB8]">
                      Issued {cert.date}
                    </p>
                  )}

                  {cert.credentialId && (
                    <p className="font-label text-[10px] text-[#988EB8] mt-1 break-all">
                      ID: {cert.credentialId}
                    </p>
                  )}
                </div>

                <div className="relative z-10 pt-3 border-t border-white/10">
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Show credential: ${cert.title} issued by ${cert.issuer} (opens in new tab)`}
                    className="inline-flex items-center gap-1.5 min-h-[40px] py-1.5 font-label text-[11px] uppercase tracking-[0.12em] text-[#FF7B29] hover:text-[#00F0FF] transition-colors font-semibold"
                  >
                    Show Credential
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

        {orderedCertifications.length > INITIAL_COUNT && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              aria-expanded={showAll}
              className="btn-secondary min-h-[44px] px-6 py-3 text-xs"
            >
              {showAll ? (
                <>
                  Show fewer credentials <ChevronUp size={15} aria-hidden="true" />
                </>
              ) : (
                <>
                  View all credentials ({orderedCertifications.length}){' '}
                  <ChevronDown size={15} aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Certifications;
