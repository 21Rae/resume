import React from 'react';
import { PortfolioData } from '../types';

interface HeroProps {
  data: PortfolioData | null;
  loading: boolean;
  onRegenerate: () => void;
}

export const Hero: React.FC<HeroProps> = ({ data, loading, onRegenerate }) => {
  if (loading) {
    return (
      <section className="min-h-[70vh] flex items-center justify-center bg-transparent relative">
        <div className="flex flex-col items-center gap-6 z-10">
          <div className="relative w-24 h-24">
            <div className="absolute inset-0 border-2 border-white/10 rounded-full"></div>
            <div className="absolute inset-0 border-t-2 border-cyan rounded-full animate-spin"></div>
            <div className="absolute inset-2 border-b-2 border-magenta rounded-full animate-spin direction-reverse duration-1000"></div>
          </div>
          <p className="text-cyan font-mono text-xs tracking-[0.3em] animate-pulse">
            INITIALIZING_SYSTEM...
          </p>
        </div>
      </section>
    );
  }

  if (!data) return null;

  return (
    <section id="about" className="pt-24 pb-20 md:pt-32 md:pb-32 px-6 max-w-7xl mx-auto relative">
      <div className="flex flex-col-reverse md:flex-row justify-between items-start md:items-end gap-12 md:gap-20">
        <div className="max-w-4xl flex-grow animate-fade-in-up">
          <div className="flex items-center gap-4 mb-8">
            <div className="flex items-center gap-2 px-3 py-1 bg-cyan/10 border border-cyan/30 rounded-sm">
              <span className="w-1.5 h-1.5 bg-cyan rounded-full animate-pulse shadow-[0_0_8px_#00f0ff]"></span>
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-cyan">
                STATUS: ONLINE
              </span>
            </div>
            <h2 className="text-sm font-mono font-bold uppercase tracking-[0.2em] text-secondary border-l border-white/20 pl-4">
              {data.role}
            </h2>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.9] tracking-tighter mb-8 animate-fade-in-up delay-100 relative group">
            <span className="relative z-10">{data.tagline}</span>
            <span className="absolute top-0 left-0 -ml-1 text-cyan/30 z-0 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-100 select-none pointer-events-none mix-blend-screen">
              {data.tagline}
            </span>
            <span className="absolute top-0 left-0 -ml-1 text-magenta/30 z-0 opacity-0 group-hover:opacity-100 group-hover:-translate-x-1 transition-all duration-100 select-none pointer-events-none mix-blend-screen">
              {data.tagline}
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-secondary max-w-2xl leading-relaxed font-light mb-12 animate-fade-in-up delay-200 border-l-2 border-cyan/20 pl-6">
            {data.about}
          </p>
          
           <div className="flex flex-wrap gap-6 min-w-[200px] animate-fade-in-up delay-300">
             <button 
              onClick={onRegenerate}
              className="relative px-8 py-4 bg-transparent group overflow-hidden transition-all duration-300"
            >
              <div className="absolute inset-0 border border-cyan/30 clip-corner bg-cyan/5 group-hover:bg-cyan/10 transition-colors"></div>
              {/* Corner Accents */}
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-cyan"></div>
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-cyan"></div>
              
              <div className="relative flex items-center gap-3">
                <svg className="w-4 h-4 text-cyan group-hover:rotate-180 transition-transform duration-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 21h5v-5"/></svg>
                <span className="font-mono text-sm font-bold uppercase tracking-widest text-cyan group-hover:text-white transition-colors">Re-Initialize</span>
              </div>
            </button>
            
            <a href="#projects" className="relative px-8 py-4 bg-white text-black group overflow-hidden transition-all duration-300 clip-corner hover:bg-cyan">
              <span className="font-mono text-sm font-bold uppercase tracking-widest relative z-10 flex items-center gap-2">
                Explore Data
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </span>
            </a>
          </div>
        </div>
        
        {data.profileImage && (
          <div className="w-full md:w-[320px] lg:w-[400px] flex-shrink-0 mb-8 md:mb-0 animate-fade-in-up delay-200">
             <div className="aspect-[3/4] md:aspect-square relative group">
                {/* Tech Frame */}
                <div className="absolute -inset-4 border border-white/5 bg-white/5 backdrop-blur-sm -z-10 clip-corner"></div>
                <div className="absolute -top-1 -right-1 w-20 h-20 border-t-2 border-r-2 border-cyan/50 rounded-tr-3xl z-20"></div>
                <div className="absolute -bottom-1 -left-1 w-20 h-20 border-b-2 border-l-2 border-magenta/50 rounded-bl-3xl z-20"></div>
                
                {/* Image Container - REMOVED: grayscale, mix-blend-overlay, scanlines */}
                <div className="w-full h-full overflow-hidden clip-corner relative z-10">
                  <img 
                    src={data.profileImage} 
                    alt={data.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://ui-avatars.com/api/?name=Emmanuel+Solomon&background=000&color=00f0ff&size=512&bold=true&font-size=0.33";
                    }}
                  />
                  {/* Subtle inner shadow for depth, no tint */}
                  <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(0,0,0,0.5)] pointer-events-none"></div>
                </div>
                
                {/* Tech Metadata */}
                <div className="absolute bottom-4 left-4 z-30 flex flex-col gap-1">
                  <span className="text-[10px] font-mono text-cyan bg-black/80 px-2 py-0.5">ID: 71BA01259</span>
                  <span className="text-[10px] font-mono text-white bg-black/80 px-2 py-0.5">SEC_LEVEL: 05</span>
                </div>
             </div>
          </div>
        )}
      </div>
    </section>
  );
};