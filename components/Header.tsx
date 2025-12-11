import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b border-white/5 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="relative w-10 h-10 flex items-center justify-center border border-white/20 bg-white/5 overflow-hidden group-hover:border-cyan/50 transition-colors">
            <div className="absolute inset-0 bg-cyan/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <span className="font-mono font-bold text-xl text-white group-hover:text-cyan transition-colors">ES</span>
            {/* Corner marks */}
            <div className="absolute top-0 left-0 w-1 h-1 bg-white group-hover:bg-cyan"></div>
            <div className="absolute top-0 right-0 w-1 h-1 bg-white group-hover:bg-cyan"></div>
            <div className="absolute bottom-0 left-0 w-1 h-1 bg-white group-hover:bg-cyan"></div>
            <div className="absolute bottom-0 right-0 w-1 h-1 bg-white group-hover:bg-cyan"></div>
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg tracking-tight leading-none text-white group-hover:text-cyan transition-colors">
              EMMANUEL SOLOMON
            </span>
            <span className="text-[10px] text-secondary font-mono tracking-widest leading-none mt-1">
              SYS_ADMIN // PORTFOLIO_V2
            </span>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {['Work', 'Insights', 'Certificates', 'About', 'Contact'].map((item, index) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="relative text-xs font-mono font-medium text-secondary hover:text-cyan transition-colors uppercase tracking-widest group"
            >
              <span className="opacity-0 group-hover:opacity-100 absolute -left-3 text-cyan transition-opacity">&lt;</span>
              {item}
              <span className="opacity-0 group-hover:opacity-100 absolute -right-3 text-cyan transition-opacity">/&gt;</span>
              <span className="block h-[1px] w-0 group-hover:w-full bg-cyan absolute -bottom-1 transition-all duration-300"></span>
            </a>
          ))}
        </nav>

        <button className="md:hidden p-2 text-white hover:text-cyan hover:bg-white/5 border border-transparent hover:border-white/10 transition-all">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
      
      {/* Scanline decoration */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-cyan/50 to-transparent opacity-50"></div>
    </header>
  );
};