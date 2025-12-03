import React from 'react';
import { ExclusiveBet } from '../types';
import { ExternalLink, ArrowRight } from 'lucide-react';

interface ExclusiveSectionProps {
  items: ExclusiveBet[];
}

export const ExclusiveSection: React.FC<ExclusiveSectionProps> = ({ items }) => {
  return (
    <div className="w-full relative z-20 -mt-10 mb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-center gap-3 mb-8">
          <div className="h-8 w-1.5 bg-brand-orange rounded-full shadow-[0_0_15px_rgba(249,115,22,0.5)]"></div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight drop-shadow-md">
            Apostas Exclusivas
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {items.map((item) => (
            <a
              key={item.id}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative h-[450px] rounded-[32px] overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_60px_-12px_rgba(0,0,0,0.6)] border border-white/10"
            >
              {/* Background Image with Zoom Effect */}
              <div className="absolute inset-0 z-0">
                <img 
                  src={item.imageUrl} 
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent opacity-90" />
                <div className={`absolute inset-0 bg-gradient-to-br ${item.accentColor} opacity-20 mix-blend-overlay group-hover:opacity-30 transition-opacity`} />
              </div>

              {/* Shine Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
                 <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-10 animate-shimmer" />
              </div>

              {/* Content */}
              <div className="absolute inset-0 z-10 flex flex-col justify-end p-8 md:p-10">
                <div className="transform transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                  
                  {/* Badge */}
                  <div className={`inline-flex items-center px-4 py-1.5 rounded-full bg-gradient-to-r ${item.accentColor} text-white text-xs font-bold uppercase tracking-wider mb-4 shadow-lg`}>
                    Destaque 5K
                  </div>

                  <h3 className="text-4xl md:text-5xl font-black text-white mb-3 drop-shadow-lg leading-tight">
                    {item.title}
                  </h3>
                  
                  <p className="text-lg text-slate-300 mb-8 font-light border-l-2 border-brand-orange pl-4">
                    {item.subtitle}
                  </p>

                  <div className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-white text-brand-dark font-bold text-lg hover:bg-brand-orange hover:text-white transition-all duration-300 shadow-xl group-hover:shadow-brand-orange/20">
                    <span>Clique para apostar agora</span>
                    <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};