import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { certificates } from '../data';
import { FaAward, FaTimes } from 'react-icons/fa';

const Certificates = () => {
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [isZoomed, setIsZoomed] = useState(true);

  useEffect(() => {
    if (!selectedCertificate) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedCertificate(null);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedCertificate]);

  const openCertificate = (certificate) => {
    setSelectedCertificate(certificate);
    setIsZoomed(true);
  };

  return (
    <section id="certificates" className="py-20">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#B8791A]">Certificates</p>
          <h2 className="mt-4 text-3xl font-bold text-[#4A2E17] md:text-4xl">Credentials & Learning</h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {certificates.map((certificate, index) => (
            <motion.div
              key={certificate.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="glass-card group overflow-hidden"
            >
              <div className="relative h-48 overflow-hidden bg-white">
                <iframe
                  src={`${certificate.file}#page=1&toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                  title={`${certificate.name} certificate preview`}
                  className="pointer-events-none h-full w-full border-0 bg-white"
                  loading="lazy"
                />
                <button
                  type="button"
                  onClick={() => openCertificate(certificate)}
                  aria-label={`Open ${certificate.name} certificate`}
                  className="absolute inset-0 z-10 cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#f05b56]"
                />
                <div className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#08090d]/85 text-[#ff9e8f]">
                  <FaAward aria-hidden="true" />
                </div>
              </div>
              <div className="p-6">
                <button
                  type="button"
                  onClick={() => openCertificate(certificate)}
                  className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f05b56]"
                >
                  <h3 className="text-lg font-semibold text-[#4A2E17]">{certificate.name}</h3>
                  <p className="mt-2 text-sm text-[#6A5138]">{certificate.issuer}</p>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {selectedCertificate && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-3 backdrop-blur-sm md:p-6"
          role="presentation"
          onClick={() => setSelectedCertificate(null)}
        >
          <div
            className="flex h-[92vh] w-full max-w-6xl flex-col overflow-hidden border border-white/10 bg-[#111217] shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-preview-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 md:px-6">
              <div>
                <h3 id="certificate-preview-title" className="text-sm font-semibold text-white md:text-base">
                  {selectedCertificate.name}
                </h3>
                <p className="mt-1 text-xs text-[#aaa7a4]">
                  Click the certificate to zoom {isZoomed ? 'out' : 'in'}.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCertificate(null)}
                aria-label="Close certificate preview"
                className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/10 text-white transition hover:border-[#f05b56] hover:text-[#ff9e8f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f05b56]"
              >
                <FaTimes />
              </button>
            </div>
            <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-auto bg-[#08090d] p-3 md:p-6">
              <iframe
                src={`${selectedCertificate.file}#page=1&toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                title={`${selectedCertificate.name} enlarged certificate`}
                className="h-full w-full border-0 bg-white transition-transform duration-300"
                style={{ transform: `scale(${isZoomed ? 1.08 : 0.84})` }}
              />
              <button
                type="button"
                onClick={() => setIsZoomed((zoomed) => !zoomed)}
                aria-label={`Zoom ${isZoomed ? 'out' : 'in'} certificate`}
                className="absolute inset-3 cursor-zoom-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#f05b56] md:inset-6"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Certificates;
