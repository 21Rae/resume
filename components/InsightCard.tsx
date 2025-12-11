import React from 'react';
import { Project } from '../types';

interface InsightCardProps {
  project: Project;
}

export const InsightCard: React.FC<InsightCardProps> = ({ project }) => {
  return (
    <article className="group cursor-pointer relative flex flex-col gap-5 p-6 bg-surface border border-white/5 hover:border-cyan/30 transition-all duration-500 overflow-hidden">
      {/* Hover Background Glow */}
      <div className="absolute inset-0 bg-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      {/* Tech Markers */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/20 group-hover:border-cyan transition-colors"></div>
      <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white/20 group-hover:border-cyan transition-colors"></div>
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white/20 group-hover:border-cyan transition-colors"></div>
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/20 group-hover:border-cyan transition-colors"></div>

      <div className="relative overflow-hidden aspect-[16/10] w-full bg-black border border-white/10 group-hover:border-cyan/20 transition-colors">
        <img 
          src={project.imageUrl} 
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-70 group-hover:opacity-100"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-cyan/20 opacity-0 group-hover:opacity-20 mix-blend-overlay transition-opacity"></div>
        
        {/* Holographic overlay effect */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent opacity-80"></div>
        
        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
           <span className="font-mono text-[10px] text-cyan uppercase tracking-widest bg-black/80 px-2 py-1 border border-cyan/30">
             VIEW_SOURCE
           </span>
        </div>
      </div>

      <div className="relative z-10 flex flex-col gap-3">
        <div className="flex items-center justify-between border-b border-white/10 pb-3 group-hover:border-cyan/20 transition-colors">
          <div className="flex items-center gap-3">
            <span className={`w-1.5 h-1.5 rounded-none rotate-45 ${
              project.category === 'Engineering' ? 'bg-cyan' :
              project.category === 'Data Science' ? 'bg-magenta' :
              'bg-neon'
            } group-hover:shadow-[0_0_8px_currentColor] transition-shadow`}></span>
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-secondary group-hover:text-white transition-colors">
              {project.category}
            </span>
          </div>
           <span className="text-[10px] text-gray-600 font-mono">
            [{project.date}]
          </span>
        </div>
        
        <h3 className="text-xl font-bold leading-tight text-white group-hover:text-cyan transition-colors duration-200">
          {project.title}
        </h3>
        
        <p className="text-secondary line-clamp-2 text-sm leading-relaxed font-light">
          {project.description}
        </p>

        <div className="flex items-center gap-2 text-[10px] font-mono text-gray-500 mt-2 uppercase tracking-wider">
           <span>// EST_READ: {project.readTime}</span>
        </div>
      </div>
    </article>
  );
};