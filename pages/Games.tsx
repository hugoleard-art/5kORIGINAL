import React from 'react';
import { useApp } from '../App';
import { GameCard } from '../components/GameCard';
import { BackgroundEffects } from '../components/BackgroundEffects';

export const Games: React.FC = () => {
  const { games } = useApp();

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative">
      <BackgroundEffects />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1.5 rounded-full bg-brand-orange/10 text-brand-orange text-sm font-semibold mb-6 border border-brand-orange/20">
            Todas as Loterias
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-6">Escolha seu Jogo</h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Selecione sua loteria favorita abaixo e seja direcionado para nossa plataforma segura de apostas.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {games.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </div>
    </div>
  );
};