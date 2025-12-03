import React from 'react';
import { useApp } from '../App';
import { Calendar, Hash } from 'lucide-react';

export const Results: React.FC = () => {
  const { games } = useApp();

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-white mb-4">Resultados e Jogos</h1>
          <p className="text-slate-400">Confira os últimos sorteios e prepare sua próxima aposta.</p>
        </div>

        <div className="grid gap-8">
          {games.map((game) => (
            <div key={game.id} className="glass-panel rounded-2xl overflow-hidden border border-slate-700/50">
              <div className="grid grid-cols-1 lg:grid-cols-4">
                
                {/* Header Section */}
                <div className="p-8 lg:border-r border-slate-700 bg-slate-800/30 flex flex-col justify-center">
                  <h2 className={`text-2xl font-bold ${game.color} mb-2`}>{game.name}</h2>
                  <div className="text-sm text-slate-400 flex items-center gap-2 mb-1">
                    <Hash size={14} /> Concurso: <span className="text-white">{game.lastResult?.concourse}</span>
                  </div>
                  <div className="text-sm text-slate-400 flex items-center gap-2">
                    <Calendar size={14} /> Data: <span className="text-white">{game.lastResult?.date}</span>
                  </div>
                </div>

                {/* Numbers Section */}
                <div className="p-8 lg:col-span-2 flex items-center">
                   <div>
                     <p className="text-sm font-medium text-slate-400 mb-4 uppercase tracking-wider">Números Sorteados</p>
                     <div className="flex flex-wrap gap-3">
                       {game.lastResult?.numbers.map((num, idx) => (
                         <div 
                           key={idx}
                           className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white shadow-lg ${game.bgColor}`}
                         >
                           {num.toString().padStart(2, '0')}
                         </div>
                       ))}
                     </div>
                   </div>
                </div>

                {/* Prize Section */}
                <div className="p-8 bg-slate-900/50 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-slate-700">
                  <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-1">Próximo Prêmio Estimado</span>
                  <div className="text-3xl font-bold text-white tracking-tight">
                    {game.prize}
                  </div>
                  <div className="mt-4 inline-flex items-center gap-2 text-sm text-brand-orange font-medium">
                    Sorteio: {game.nextDrawDate}
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};