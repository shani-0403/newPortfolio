import { useState } from 'react';
import { ExternalLink, ShieldCheck, Calendar, Award, UserCheck, Eye, CheckCircle2 } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useEffects';
import { portfolioData } from '../../data/portfolioData';
import SectionHeading from '../ui/SectionHeading';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Modal from '../ui/Modal';

export default function Certifications() {
  const { certificates } = portfolioData;
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section id="certifications" className="py-28 md:py-36 relative bg-gradient-to-b from-transparent via-bg-card/20 to-transparent">
      <div className="container-main">
        <SectionHeading
          label="Accredited Qualifications"
          title="Official Certifications"
          subtitle="Directly verified credentials from Infosys Springboard and I am NeoColab with official documents."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {certificates.map((cert, i) => (
            <CertCard
              key={cert.id}
              cert={cert}
              index={i}
              onClick={() => setSelectedCert(cert)}
            />
          ))}
        </div>

        {/* Certificate Modal Lightbox */}
        <Modal
          isOpen={!!selectedCert}
          onClose={() => setSelectedCert(null)}
          title={selectedCert?.fullCourseName || selectedCert?.title}
        >
          {selectedCert && <CertificateModalContent cert={selectedCert} />}
        </Modal>
      </div>
    </section>
  );
}

function CertCard({ cert, index, onClick }) {
  const ref = useScrollReveal();

  return (
    <div ref={ref} className={`reveal reveal-delay-${index + 1}`}>
      <Card
        className="h-full cursor-pointer group flex flex-col justify-between border border-border hover:border-accent-cyan/50 hover:shadow-2xl hover:shadow-accent-cyan/15 transition-all p-6 bg-bg-card/85"
        onClick={onClick}
      >
        <div>
          {/* Certificate Thumbnail Preview */}
          <div className="relative rounded-2xl overflow-hidden border border-border/90 mb-5 bg-slate-950 aspect-[4/3] shadow-md">
            <img
              src={cert.image}
              alt={cert.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/85 via-transparent to-transparent opacity-70" />
            
            <div className="absolute top-3 right-3">
              <span
                className="px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider text-white shadow"
                style={{ backgroundColor: cert.color }}
              >
                {cert.issuerLogo === 'infosys' ? 'Infosys' : 'iamneo'}
              </span>
            </div>

            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/50 backdrop-blur-[3px]">
              <span className="px-4 py-2 rounded-xl bg-accent-cyan text-slate-950 font-bold text-xs flex items-center gap-2 shadow-2xl scale-95 group-hover:scale-100 transition-transform">
                <Eye size={15} /> View Certificate
              </span>
            </div>
          </div>

          {/* Issuer & Date Strip */}
          <div className="flex items-center justify-between text-xs text-text-muted mb-2.5">
            <span className="font-bold text-text-secondary">{cert.issuer}</span>
            <span className="font-mono">{cert.date}</span>
          </div>

          {/* Title */}
          <h4 className="font-display font-bold text-lg text-text-primary group-hover:text-accent-cyan transition-colors mb-3 leading-snug">
            {cert.title}
          </h4>

          <p className="text-xs text-text-secondary line-clamp-2 mb-4 leading-relaxed">
            {cert.summary}
          </p>
        </div>

        {/* Card Footer */}
        <div className="pt-4 border-t border-border/70 flex items-center justify-between text-xs">
          <span className="inline-flex items-center gap-1.5 text-accent-emerald font-semibold">
            <ShieldCheck size={15} /> Verified
          </span>
          <span className="text-accent-cyan font-bold group-hover:underline flex items-center gap-1">
            Details & Verify <ExternalLink size={13} />
          </span>
        </div>
      </Card>
    </div>
  );
}

function CertificateModalContent({ cert }) {
  return (
    <div className="space-y-6">
      {/* High-Res Certificate Image */}
      <div className="rounded-2xl overflow-hidden border-2 border-border shadow-2xl bg-slate-950">
        <img
          src={cert.image}
          alt={cert.fullCourseName}
          className="w-full h-auto object-contain max-h-[440px]"
        />
      </div>

      {/* Meta Grid */}
      <div className="grid sm:grid-cols-2 gap-4 p-5 rounded-2xl bg-bg-primary/70 border border-border text-xs">
        <div>
          <span className="text-text-muted block mb-1">Course / Qualification</span>
          <strong className="text-text-primary font-bold text-sm">{cert.fullCourseName}</strong>
        </div>

        <div>
          <span className="text-text-muted block mb-1">Issuing Organization</span>
          <strong className="text-text-primary font-bold text-sm">{cert.issuer}</strong>
        </div>

        {cert.completedOn && (
          <div>
            <span className="text-text-muted block mb-1">Completed On</span>
            <span className="text-text-primary font-medium">{cert.completedOn}</span>
          </div>
        )}

        {cert.issuedOn && (
          <div>
            <span className="text-text-muted block mb-1">Issued On</span>
            <span className="text-text-primary font-medium">{cert.issuedOn}</span>
          </div>
        )}

        {cert.courseDuration && (
          <div>
            <span className="text-text-muted block mb-1">Course Duration</span>
            <span className="text-text-primary font-medium">{cert.courseDuration}</span>
          </div>
        )}

        {cert.certNo && (
          <div>
            <span className="text-text-muted block mb-1">Certificate Number</span>
            <code className="text-accent-cyan font-mono font-bold">{cert.certNo}</code>
          </div>
        )}

        {cert.signatory && (
          <div className="sm:col-span-2 pt-3 border-t border-border/60">
            <span className="text-text-muted block mb-1 flex items-center gap-1.5 font-semibold">
              <UserCheck size={14} className="text-accent-cyan" /> Authorized Signatory
            </span>
            <span className="text-text-secondary leading-relaxed">{cert.signatory}</span>
          </div>
        )}
      </div>

      {/* Verification CTA */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-3 border-t border-border/60">
        <div className="text-xs text-text-muted text-center sm:text-left">
          Credentials verifiable via official issuer portals.
        </div>

        {cert.verifyUrl && (
          <a
            href={cert.verifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-accent-cyan to-accent-violet text-white text-xs font-bold shadow-xl shadow-accent-cyan/25 hover:scale-105 transition-all cursor-pointer"
          >
            <ShieldCheck size={16} />
            Verify on {cert.issuerLogo === 'infosys' ? 'Wingspan' : 'iamneo.ai'}
          </a>
        )}
      </div>
    </div>
  );
}
