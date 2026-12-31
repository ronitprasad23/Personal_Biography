import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Calendar, Building2, X, ExternalLink, FileText } from 'lucide-react';
import { portfolioService } from '../services/portfolioService';
import SectionHeading from '../components/SectionHeading';
import CertificateCard from '../components/CertificateCard';
import Achievements from './Achievements';
import ScrollReveal, { StaggerGroup, StaggerItem } from '../animations/ScrollReveal';
import Button from '../components/Button';

export default function Certificates() {
  const [certificates, setCertificates] = useState(() => portfolioService.getCertificates());
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    if (!portfolioService.isApiEnabled()) return undefined;
    let active = true;
    portfolioService
      .fetchCertificates()
      .then((rows) => {
        if (active) setCertificates(rows);
      })
      .catch(() => {
        // Keep local certificates if backend is offline.
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!selectedCert) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedCert]);

  return (
    <section id="certificates" className="border-t border-[#383838]/45 py-18 sm:py-22 lg:py-26">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Certificates & Achievements"
          title="Credentials & Recognition"
          subtitle="An organised showcase for verified certifications, coursework completion records, and academic or competition milestones."
        />

        {/* Subsection 1: Certifications */}
        <div className="mt-12">
          <ScrollReveal
            variant="fadeIn"
            className="flex items-center justify-between border-b border-[#383838]/70 pb-3.5"
          >
            <h3 className="font-heading text-xl font-semibold text-white">
              Certifications
            </h3>
            <span className="text-xs font-medium text-[#8A8A8A]">
              {certificates.length} Entries
            </span>
          </ScrollReveal>

          {certificates.length === 0 ? (
            <p className="mt-7 rounded-2xl border border-[#383838]/75 bg-[#202020]/70 px-6 py-8 text-center text-sm text-[#8A8A8A]">
              No certifications added yet. Add entries anytime via Django Admin.
            </p>
          ) : (
            <StaggerGroup
              staggerDelay={0.09}
              className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {certificates.map((certificate) => (
                <StaggerItem key={certificate.id} className="h-full">
                  <CertificateCard
                    certificate={certificate}
                    onPreview={setSelectedCert}
                  />
                </StaggerItem>
              ))}
            </StaggerGroup>
          )}
        </div>

        {/* Subsection 2: Achievements */}
        <div className="mt-14 sm:mt-16">
          <Achievements />
        </div>
      </div>

      {/* Certificate Preview Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90svh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#383838] bg-[#202020] shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#383838] px-6 py-4">
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.16em] text-[#A879D8] uppercase">
                    Certificate Preview
                  </span>
                  <h4
                    id="certificate-modal-title"
                    className="mt-1 font-heading text-lg font-semibold text-white sm:text-xl"
                  >
                    {selectedCert.title}
                  </h4>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close certificate preview"
                  className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#383838] bg-[#151515] text-[#B8B8B8] transition-colors hover:border-[#36B9E9]/60 hover:text-white"
                >
                  <X size={17} />
                </button>
              </div>

              <div className="overflow-y-auto p-6">
                <div className="overflow-hidden rounded-xl border border-[#383838] bg-[#151515]">
                  {selectedCert.previewUrl ? (
                    selectedCert.previewUrl.toLowerCase().split('?')[0].endsWith('.pdf') ? (
                      <iframe
                        src={selectedCert.previewUrl}
                        title={selectedCert.title}
                        className="h-[420px] w-full bg-[#151515]"
                      />
                    ) : (
                      <img
                        src={selectedCert.previewUrl}
                        alt={selectedCert.title}
                        className="max-h-[380px] w-full object-contain"
                      />
                    )
                  ) : (
                    <div className="flex flex-col items-center justify-center gap-3 px-6 py-14 text-center">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#383838] bg-[#202020] text-[#A879D8]">
                        <Award size={28} strokeWidth={1.6} />
                      </div>
                      <p className="font-heading text-base font-semibold text-white">
                        Document Preview Slot
                      </p>
                      <p className="max-w-sm text-xs leading-relaxed text-[#8A8A8A]">
                        Attach your verified certificate image or PDF by setting{' '}
                        <code className="rounded bg-[#202020] px-1.5 py-0.5 text-[#36B9E9]">
                          previewUrl
                        </code>{' '}
                        inside{' '}
                        <code className="rounded bg-[#202020] px-1.5 py-0.5 text-[#E4E4E4]">
                          src/data/certificatesData.js
                        </code>
                        .
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-5 grid grid-cols-1 gap-3 text-sm sm:grid-cols-3">
                  <div className="rounded-xl border border-[#383838]/75 bg-[#151515]/80 p-3.5">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#8A8A8A]">
                      <Building2 size={12} />
                      Issuer
                    </span>
                    <p className="mt-1 text-xs font-medium text-white">{selectedCert.issuer}</p>
                  </div>
                  <div className="rounded-xl border border-[#383838]/75 bg-[#151515]/80 p-3.5">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#8A8A8A]">
                      <Calendar size={12} />
                      Completion Date
                    </span>
                    <p className="mt-1 text-xs font-medium text-white">{selectedCert.date}</p>
                  </div>
                  <div className="rounded-xl border border-[#383838]/75 bg-[#151515]/80 p-3.5">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#8A8A8A]">
                      <FileText size={12} />
                      Format
                    </span>
                    <p className="mt-1 text-xs font-medium text-white">{selectedCert.fileType}</p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#B8B8B8]">
                  {selectedCert.summary}
                </p>

                <div className="mt-6 flex justify-end gap-3">
                  {selectedCert.previewUrl && (
                    <Button
                      href={selectedCert.previewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="primary"
                      size="sm"
                    >
                      <ExternalLink size={14} />
                      <span>Open Full File</span>
                    </Button>
                  )}
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setSelectedCert(null)}
                  >
                    Close
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
