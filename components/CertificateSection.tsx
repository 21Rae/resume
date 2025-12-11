import React from 'react';
import { Certificate } from '../types';

interface CertificateSectionProps {
  certificates: Certificate[];
}

export const CertificateSection: React.FC<CertificateSectionProps> = ({ certificates }) => {
  if (!certificates || certificates.length === 0) return null;

  return (
    <section id="certificates" className="py-24 px-6 border-t border-white/5 bg-black/40 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full border-l border-white/5 bg-white/[0.01] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6 border-b border-white/10 pb-8">
          <div className="max-w-xl">
             <div className="flex items-center gap-3 mb-4">
               <div className="h-[1px] w-12 bg-cyan"></div>
               <span className="text-xs font-mono font-bold uppercase tracking-widest text-cyan">
                Verified Credentials
              </span>
             </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
              Certifications_Database
            </h2>
          </div>
          <div className="font-mono text-xs text-secondary text-right">
             TOTAL_RECORDS: {certificates.length.toString().padStart(2, '0')}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {certificates.map((cert) => (
            <a 
              key={cert.id}
              href={cert.credentialUrl}
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex items-start p-5 bg-surface/50 border border-white/10 hover:border-cyan/40 hover:bg-surface relative overflow-hidden transition-all duration-300"
            >
              {/* Scanline hover effect */}
              <div className="absolute inset-0 bg-gradient-to-b from-cyan/5 to-transparent translate-y-[-100%] group-hover:translate-y-[100%] transition-transform duration-700 ease-in-out"></div>
              
              <div className="absolute top-2 right-2 flex gap-1 opacity-50 group-hover:opacity-100 transition-opacity">
                <div className="w-1 h-1 bg-white/20 rounded-full"></div>
                <div className="w-1 h-1 bg-white/20 rounded-full"></div>
                <div className="w-1 h-1 bg-cyan rounded-full shadow-[0_0_5px_#00f0ff]"></div>
              </div>

              <div className="flex-shrink-0 mr-5 w-12 h-12 flex items-center justify-center bg-black border border-white/10 p-2 group-hover:border-cyan/50 transition-colors">
                <img 
                  src={cert.imageUrl} 
                  alt={cert.issuer} 
                  className="w-full h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(cert.issuer)}&background=000&color=fff&size=128`;
                  }}
                  loading="lazy"
                />
              </div>
              <div className="flex-grow z-10">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-mono font-bold text-cyan uppercase tracking-widest line-clamp-1">
                    {cert.issuer}
                  </span>
                  <h3 className="text-sm font-bold text-white group-hover:text-cyan transition-colors leading-tight line-clamp-2">
                    {cert.title}
                  </h3>
                   <span className="text-[10px] text-gray-500 mt-2 font-mono flex items-center gap-2">
                    <span className="w-1 h-1 bg-gray-500 rounded-full"></span>
                    ISSUED: {cert.date}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};