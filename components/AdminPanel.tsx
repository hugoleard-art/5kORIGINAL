import React, { useState } from 'react';
import { useApp } from '../App';
import { Game } from '../types';
import { X, Save, RefreshCw } from 'lucide-react';
import { Button } from './Button';

export const AdminPanel: React.FC = () => {
  const { games, updateGameResult, toggleAdminMode } = useApp();
  const [selectedGameId, setSelectedGameId] = useState<string>(games[0].id);
  const [prize, setPrize] = useState('');
  const [numbers, setNumbers] = useState('');

  const selectedGame = games.find(g => g.id === selectedGameId);

  const handleSave = () => {
    if (!selectedGame) return;
    
    // Parse numbers string "1, 2, 3" to array [1, 2, 3]
    const parsedNumbers = numbers.split(',')
      .map(n => parseInt(n.trim()))
      .filter(n => !isNaN(n));

    updateGameResult(selectedGameId, {
      numbers: parsedNumbers.length > 0 ? parsedNumbers : (selectedGame.lastResult?.numbers || []),
      date: new Date().toLocaleDateString('pt-BR'),
      concourse: String(Number(selectedGame.lastResult?.concourse) + 1)
    }, prize || selectedGame.prize);

    alert('Jogo atualizado com sucesso!');
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-800/50">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <RefreshCw className="text-brand-orange" />
            Administração: Atualizar Resultados
          </h2>
          <button onClick={toggleAdminMode} className="text-slate-400 hover:text-white">
            <X />
          </button>
        </div>

        <div className="p-6 grid gap-6">
          {/* Game Selector */}
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">Selecione o Jogo</label>
            <div className="flex gap-2 flex-wrap">
              {games.map(game => (
                <button
                  key={game.id}
                  onClick={() => {
                    setSelectedGameId(game.id);
                    setPrize(game.prize);
                    setNumbers(game.lastResult?.numbers.join(', ') || '');
                  }}
                  className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                    selectedGameId === game.id 
                      ? 'bg-brand-blue text-white' 
                      : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                  }`}
                >
                  {game.name}
                </button>
              ))}
            </div>
          </div>

          {selectedGame && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Novo Prêmio Estimado</label>
                <input 
                  type="text" 
                  value={prize}
                  onChange={(e) => setPrize(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none"
                  placeholder="Ex: R$ 50.000.000,00"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Números Sorteados (separados por vírgula)</label>
                <input 
                  type="text" 
                  value={numbers}
                  onChange={(e) => setNumbers(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none"
                  placeholder="Ex: 4, 8, 15, 16, 23, 42"
                />
                <p className="text-xs text-slate-500 mt-1">Concurso será incrementado automaticamente e data atualizada para hoje.</p>
              </div>

              <div className="pt-4 flex justify-end gap-3">
                 <Button variant="outline" onClick={toggleAdminMode}>Cancelar</Button>
                 <Button variant="primary" onClick={handleSave} className="flex items-center gap-2">
                   <Save size={18} /> Salvar Alterações
                 </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};