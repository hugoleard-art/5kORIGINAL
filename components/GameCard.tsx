import React from 'react';
import { Game } from '../types';
import { ExternalLink, Sparkles } from 'lucide-react';
import { CountUpAnimation } from './CountUpAnimation';

interface GameCardProps {
  game: Game;
}

export const GameCard: React.FC<GameCardProps> = ({ game }) => {
  return (
    <a 
      href={game.betUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex flex-col justify-between p-[1px] rounded-3xl transition-all duration-500 hover:transform hover:-translate-y-2 hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)] h-full"
    >
      {/* Gradient Border Background */}
      <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br from-white/20 via-transparent to-white/5 opacity-50 group-hover:opacity-100 transition-opacity duration-500`} />
      
      {/* Inner Content Card */}
      <div className="relative h-full bg-slate-900/60 backdrop-blur-xl rounded-[23px] overflow-hidden p-6 flex flex-col justify-between z-10 border border-white/5">
        
        {/* Glow Effect on Hover */}
        <div className={`absolute top-0 right-0 -mr-20 -mt-20 w-48 h-48 bg-gradient-to-br ${game.bgColor.replace('bg-', 'from-')} to-transparent opacity-0 group-hover:opacity-20 blur-3xl transition-opacity duration-700`} />

        <div>
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className={`p-3 rounded-2xl ${game.bgColor} bg-opacity-20 border border-white/10 group-hover:scale-110 transition-transform duration-300 shadow-inner`}>
               {/* Decorative Icon/Letter */}
               <span className={`text-xl font-black ${game.color} drop-shadow-md`}>{game.name.substring(0, 2).toUpperCase()}</span>
            </div>
            <ExternalLink className="text-slate-500 group-hover:text-white transition-colors duration-300" size={20} />
          </div>

          {/* Title */}
          <h3 className={`text-2xl font-bold text-white mb-2 tracking-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r ${game.bgColor.replace('bg-', 'from-')} to-white transition-all duration-300`}>
            {game.name}
          </h3>

          <div className="h-px w-full bg-gradient-to-r from-white/10 to-transparent my-4" />

          {/* Prize */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-1">
              <Sparkles size={12} className="text-brand-orange animate-pulse" />
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Estimativa de Prêmio</p>
            </div>
            <div className="text-2xl md:text-3xl font-black text-white tracking-tight group-hover:text-shimmer transition-all">
              <CountUpAnimation value={game.prize} />
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className={`w-full py-3.5 rounded-xl flex items-center justify-center gap-2 text-white font-bold text-sm tracking-wide transition-all duration-300 shadow-lg 
          bg-gradient-to-r ${game.bgColor.replace('bg-', 'from-')} ${game.bgColor.replace('bg-', 'to-').replace('600', '500')} 
          opacity-90 group-hover:opacity-100 group-hover:shadow-${game.color.split('-')[1]}-500/30 group-hover:scale-[1.02]`}
        >
          <span>APOSTAR AGORA</span>
        </div>
      </div>
    </a>
  );
};