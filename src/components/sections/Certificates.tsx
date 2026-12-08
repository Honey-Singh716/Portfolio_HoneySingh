// src/components/sections/Certificates.tsx
import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TechTag } from '@/components/ui/TechTag';
import { certificates, type Certificate } from '@/data/certificates';
import {
  Award,
  ArrowUpRight,
  BadgeCheck,
  Calendar,
  ChevronDown,
  ChevronUp,
  Maximize2,
  X,
} from 'lucide-react';

const INITIAL_VISIBLE_COUNT = 6;

export function Certificates() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [showAll, setShowAll] = useState(false);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(certificates.map((c) => c.category)));
    return ['All', ...unique];
  }, []);

  // Automatically enable category filtering once >2 certificates exist across multiple categories
  const showFilters = certificates.length > 2 && categories.length > 2;

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return certificates;
    return certificates.filter((c) => c.category === activeCategory);
  }, [activeCategory]);

  const visibleCertificates = showAll
    ? filtered
    : filtered.slice(0, INITIAL_VISIBLE_COUNT);
  const hasMore = filtered.length > INITIAL_VISIBLE_COUNT;

  const gridClass =
    visibleCertificates.length <= 2
      ? 'grid md:grid-cols-2 gap-6'
      : 'grid md:grid-cols-2 lg:grid-cols-3 gap-6';

  useEffect(() => {
    if (!selectedCert) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCert]);

  return (
    <section id="certificates" className="py-24 lg:py-32 section-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading
            eyebrow="Verified Credentials"
            title="Certifications."
            subtitle="Skill certifications and verified technical credentials earned across core programming languages, databases, and engineering domains."
          />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
            className="inline-flex items-center gap-2 self-start md:self-auto px-3.5 py-2 rounded-full border border-border-subtle bg-bg-card"
          >
            <BadgeCheck size={14} className="text-accent-blue" />
            <span className="font-mono text-xs text-text-secondary">
              {certificates.length} Verified Credential{certificates.length === 1 ? '' : 's'}
            </span>
          </motion.div>
        </div>

        {/* Category Filter Tabs (scales cleanly when >2 certificates are added) */}
        {showFilters && (
          <div className="mt-12 flex flex-wrap gap-2">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveCategory(cat);
                    setShowAll(false);
                  }}
                  className={`relative px-4 py-2 rounded-full text-xs font-mono transition-colors duration-200 ${
                    isActive
                      ? 'text-text-primary'
                      : 'text-text-muted hover:text-text-secondary border border-border-subtle hover:border-border-medium'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="certificate-filter-pill"
                      className="absolute inset-0 bg-bg-tertiary border border-border-medium rounded-full"
                      transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                    />
                  )}
                  <span className="relative">{cat}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Certificates Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28 }}
            className={`${showFilters ? 'mt-8' : 'mt-14'} ${gridClass}`}
          >
            {visibleCertificates.map((cert, index) => (
              <CertificateCard
                key={cert.id}
                certificate={cert}
                index={index}
                onPreview={() => setSelectedCert(cert)}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Expand / Collapse toggle once >6 certificates are listed */}
        {hasMore && (
          <div className="mt-10 flex justify-center">
            <button
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border-subtle bg-bg-card hover:border-border-medium text-xs font-mono text-text-secondary hover:text-text-primary transition-all duration-200"
            >
              {showAll ? (
                <>
                  Show fewer credentials <ChevronUp size={14} />
                </>
              ) : (
                <>
                  Show all {filtered.length} credentials <ChevronDown size={14} />
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Lightbox Modal for full-resolution certificate inspection */}
      <AnimatePresence>
        {selectedCert && (
          <CertificateModal
            certificate={selectedCert}
            onClose={() => setSelectedCert(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

interface CertificateCardProps {
  certificate: Certificate;
  index: number;
  onPreview: () => void;
}

function CertificateCard({ certificate, index, onPreview }: CertificateCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      whileHover={{ y: -4 }}
      transition={{
        duration: 0.5,
        delay: (index % 3) * 0.08,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className="group relative rounded-2xl border border-border-subtle bg-bg-card hover:border-border-medium transition-colors duration-300 flex flex-col overflow-hidden"
    >
      {/* Top hairline glow on hover (matches ProjectCard) */}
      <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-accent-blue/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 pointer-events-none" />

      {/* Subtle corner accent glow */}
      <div
        className="absolute -top-6 -right-6 w-32 h-32 rounded-full blur-[48px] opacity-0 group-hover:opacity-15 transition-opacity duration-500 pointer-events-none"
        style={{ backgroundColor: certificate.accent }}
      />

      {/* Certificate Image Preview */}
      <button
        type="button"
        onClick={onPreview}
        aria-label={`Preview ${certificate.title} certificate`}
        className="relative m-4 mb-0 rounded-xl overflow-hidden border border-border-subtle bg-bg-primary aspect-[1190/907] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue"
      >
        <img
          src={certificate.image}
          alt={`${certificate.title} — ${certificate.issuer} Certificate`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />

        {/* Subtle dark vignette + sheen sweep on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />

        {/* Preview badge pill */}
        <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-bg-primary/85 backdrop-blur-md border border-border-medium text-[11px] font-mono text-text-primary opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <Maximize2 size={12} className="text-accent-blue" />
          <span>Inspect</span>
        </div>
      </button>

      {/* Card Body */}
      <div className="p-6 flex flex-col flex-1 justify-between">
        <div>
          {/* Issuer & Date */}
          <div className="flex items-center justify-between gap-3 mb-3">
            <div className="inline-flex items-center gap-2">
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center border"
                style={{
                  backgroundColor: `${certificate.accent}14`,
                  borderColor: `${certificate.accent}30`,
                }}
              >
                <Award size={14} style={{ color: certificate.accent }} />
              </div>
              <span className="font-mono text-xs text-text-secondary">
                {certificate.issuer}
              </span>
            </div>

            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-text-muted">
              <Calendar size={12} />
              {certificate.issuedDate}
            </span>
          </div>

          {/* Title */}
          <h3 className="font-heading text-lg font-semibold text-text-primary group-hover:text-white transition-colors mb-2">
            {certificate.title}
          </h3>

          {/* Summary */}
          <p className="text-text-secondary text-sm leading-relaxed mb-4">
            {certificate.summary}
          </p>

          {/* Skills */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {certificate.skills.map((skill) => (
              <TechTag key={skill} label={skill} />
            ))}
          </div>
        </div>

        {/* Footer: Credential ID & Verify Link */}
        <div className="pt-4 border-t border-border-subtle flex items-center justify-between gap-3">
          <span className="font-mono text-[11px] text-text-muted truncate">
            ID: {certificate.credentialId}
          </span>

          <a
            href={certificate.verifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link inline-flex items-center gap-1.5 font-mono text-xs text-text-secondary hover:text-accent-blue transition-colors shrink-0"
          >
            <span>Verify Credential</span>
            <ArrowUpRight
              size={13}
              className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform duration-200"
            />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

interface CertificateModalProps {
  certificate: Certificate;
  onClose: () => void;
}

function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 8 }}
        transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl rounded-2xl border border-border-medium bg-bg-card overflow-hidden shadow-2xl"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-border-subtle">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center border shrink-0"
              style={{
                backgroundColor: `${certificate.accent}16`,
                borderColor: `${certificate.accent}35`,
              }}
            >
              <Award size={15} style={{ color: certificate.accent }} />
            </div>
            <div className="min-w-0">
              <h4 className="font-heading text-sm sm:text-base font-semibold text-text-primary truncate">
                {certificate.title}
              </h4>
              <p className="font-mono text-[11px] text-text-muted truncate">
                {certificate.issuer} · Earned {certificate.issuedDate} · ID: {certificate.credentialId}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={certificate.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-border-medium text-xs font-mono text-text-secondary hover:border-accent-blue hover:text-accent-blue transition-colors"
            >
              <span>Verify</span>
              <ArrowUpRight size={13} />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate preview"
              className="p-2 rounded-full border border-border-subtle text-text-muted hover:text-text-primary hover:border-border-medium transition-colors"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* High-res certificate frame */}
        <div className="p-4 sm:p-6 bg-bg-primary flex items-center justify-center">
          <img
            src={certificate.image}
            alt={`${certificate.title} — ${certificate.issuer} Certificate`}
            className="w-full max-h-[75vh] object-contain rounded-lg border border-border-subtle"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
