import { motion } from 'motion/react';
import { Award, Calendar, Eye, FileText } from 'lucide-react';
import Button from './Button';
import { MOTION_EASE } from '../animations/motionVariants';

export default function CertificateCard({ certificate, onPreview }) {
  const isPdf = Boolean(
    certificate.previewUrl && certificate.previewUrl.toLowerCase().split('?')[0].endsWith('.pdf')
  );

  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ duration: 0.22, ease: MOTION_EASE }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#383838] bg-[#202020] transition-colors duration-250 hover:border-[#A879D8]/55"
    >
      {/* Certificate Visual / PDF Frame / Placeholder */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#383838]/70 bg-[#181818]">
        {certificate.previewUrl && !isPdf ? (
          <img
            src={certificate.previewUrl}
            alt={certificate.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : isPdf ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2.5 bg-gradient-to-br from-[#191E24] via-[#17171A] to-[#211C28] p-6 text-center transition-colors duration-300 group-hover:from-[#1D242C]">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#36B9E9]/35 bg-[#36B9E9]/10 text-[#36B9E9] transition-transform duration-250 ease-out group-hover:scale-105">
              <FileText size={24} strokeWidth={1.7} />
            </div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#B9E8FA] uppercase">
              PDF Certificate Attached
            </p>
          </div>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2.5 bg-gradient-to-br from-[#1A1A1A] via-[#171717] to-[#1F1B24] p-6 text-center transition-colors duration-300 group-hover:from-[#1D1B22]">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#383838] bg-[#202020] text-[#A879D8] transition-transform duration-250 ease-out group-hover:scale-105">
              <Award size={22} strokeWidth={1.7} />
            </div>
            <p className="text-[11px] font-medium tracking-[0.14em] text-[#8A8A8A] uppercase">
              {certificate.fileType} Placeholder
            </p>
          </div>
        )}

        <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-md border border-[#383838] bg-[#151515]/85 px-2 py-0.5 text-[10px] font-medium text-[#B8B8B8] backdrop-blur-sm">
          <FileText size={11} />
          {certificate.fileType}
        </span>
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h4 className="font-heading text-base font-semibold leading-snug text-white transition-colors duration-200 group-hover:text-[#D8BFEF] sm:text-lg">
          {certificate.title}
        </h4>
        <p className="mt-1.5 text-xs font-medium text-[#36B9E9]">{certificate.issuer}</p>

        <div className="mt-2.5 flex items-center gap-1.5 text-xs text-[#8A8A8A]">
          <Calendar size={13} />
          <span>{certificate.date}</span>
        </div>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-[#B8B8B8]">
          {certificate.summary}
        </p>

        <div className="mt-5 border-t border-[#383838]/75 pt-4">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onPreview(certificate)}
            className="group/btn w-full hover:border-[#A879D8]/60 hover:text-[#E8D5FA]"
          >
            <Eye
              size={14}
              className="transition-transform duration-200 ease-out group-hover/btn:scale-110"
              aria-hidden="true"
            />
            <span>View Certificate</span>
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
