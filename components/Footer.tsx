import React from 'react';
import { SocialLink } from '../types';

interface FooterProps {
  socials: SocialLink[];
}

export const Footer: React.FC<FooterProps> = ({ socials }) => {
  return (
    <footer id="contact" className="bg-black text-white py-20 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
        <div className="flex flex-col gap-6">
          <h2 className="text-4xl md:text-5xl font-bold max-w-lg leading-tight">
            Have an idea?<br/>
            <span className="text-gray-500">Let's build it together.</span>
          </h2>
          <a href="mailto:hello@emmanuelsolomon.dev" className="text-xl underline decoration-gray-600 underline-offset-8 hover:text-gray-300 transition-colors">
            hello@emmanuelsolomon.dev
          </a>
        </div>

        <div className="flex flex-col gap-8 md:items-end">
          <div className="flex gap-6">
            {socials.map((link) => (
              <a 
                key={link.platform} 
                href={link.url}
                target="_blank"
                rel="noopener noreferrer" 
                className="text-gray-400 hover:text-white uppercase text-sm font-bold tracking-widest transition-colors"
              >
                {link.platform}
              </a>
            ))}
          </div>
          <p className="text-gray-600 text-sm">
            © {new Date().getFullYear()} Emmanuel Solomon. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};