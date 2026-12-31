import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award } from 'lucide-react';
import { certifications } from '../data/certifications';
import OptionWheel from './OptionWheel';
import './Certifications.css';
import './CertificationCarousel.css';

import googleLogo from '../assets/logos/google.svg';
import mongodbLogo from '../assets/logos/mongodb.svg';
import ulsaLogo from '../assets/logos/ulsa.svg';

const getIssuerLogo = (issuer = "") => {
  const normalized = issuer.toLowerCase();
  if (normalized.includes("google")) return googleLogo;
  if (normalized.includes("mongodb")) return mongodbLogo;
  if (normalized.includes("latino") || normalized.includes("ulsa")) return ulsaLogo;
  return null;
};

const Certifications = () => {
  const [selectedCertification, setSelectedCertification] = useState(0);

  const currentCertification = certifications[selectedCertification];

  return (
    <section id="certifications" className="certifications-section">
      <div className="absolute inset-x-0 top-0 vice-divider" aria-hidden="true" />
      {/* Subtle Background Grid */}
      <div className="cert-bg-grid opacity-60"></div>

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8 md:mb-12 text-center"
        >
          <span className="section-eyebrow block mb-2">CREDENTIALS // 06</span>
          <h2 className="heading-2">
            Certifications &amp; <span className="gta-gradient-text">Credentials</span>
          </h2>
          <p className="text-[var(--text-secondary)] max-w-2xl mt-3 mx-auto text-sm sm:text-base">
            A collection of my technical certifications, demonstrating continuous learning and upskilling in modern technologies.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">
          
          <div className="w-full lg:w-1/2 h-[350px] lg:h-[500px] relative pointer-events-auto">
            <OptionWheel
              items={certifications.map(cert => cert.title)}
              defaultSelected={0}
              side="left"
              fontSize={1.8}
              spacing={2.0}
              curve={1}
              tilt={6}
              blur={2}
              fade={0.25}
              smoothing={200}
              inset={20}
              loop={false}
              draggable
              textColor="var(--text-secondary)"
              activeColor="var(--text-primary)"
              onChange={(index) => setSelectedCertification(index)}
            />
          </div>

          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
            <AnimatePresence mode="wait">
              {currentCertification && (
                <motion.div
                  key={selectedCertification}
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="w-full max-w-[340px] h-[440px] cert-card-wrapper active relative pointer-events-auto"
                  style={{ position: 'relative' }}
                >
                  <div className="cert-custom-card">
                    <div className="cert-logo-layer">
                      {getIssuerLogo(currentCertification.provider || currentCertification.issuer) && (
                        <img
                          src={getIssuerLogo(currentCertification.provider || currentCertification.issuer)}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          className="cert-logo-watermark"
                          aria-hidden="true"
                        />
                      )}
                    </div>

                    <div className="cert-content-layer">
                      <div className="cert-header">
                        <span className="cert-issuer">{currentCertification.provider || currentCertification.issuer}</span>
                        <span className="cert-icon"><Award size={20} strokeWidth={2.5} /></span>
                      </div>
                      <h3 className="cert-title">{currentCertification.title}</h3>
                      <div className="cert-footer">
                        <div className="cert-divider"></div>
                        <span className="cert-date">Issued {currentCertification.issued || currentCertification.issuedDate || currentCertification.date}</span>
                        <a href={currentCertification.credential || currentCertification.credentialUrl || currentCertification.link} target="_blank" rel="noopener noreferrer" className="cert-btn pointer-events-auto">
                          View Credential ↗
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Certifications;
