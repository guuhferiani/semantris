import React from 'react';
import { Trophy, TrendingUp } from 'lucide-react';

const StatsPanel = ({ score, level }) => {
  return (
    <div className="flex gap-4 mb-4">
      {/* Painel de Pontuação */}
      <div className="flex-1 bg-slate-900/80 border border-slate-800 p-4 rounded-lg flex flex-col items-center">
        <div className="text-[10px] text-slate-500 uppercase tracking-widest mb-1 flex items-center gap-1">
          <Trophy size={10} /> Pontuação
        </div>
        <div className="text-3xl font-bold neon-text">{score}</div>
      </div>

      {/* Painel de Nível */}
      <div className="flex-1 bg-slate-900/80 border border-slate-800 p-4 rounded-lg flex flex-col items-center">
        <div className="text-[10px] text-slate-500 uppercase tracking-widest mb-1 flex items-center gap-1">
          <TrendingUp size={10} /> Dificuldade
        </div>
        <div className="text-3xl font-bold text-neon-blue">Nível {level}</div>
      </div>
    </div>
  );
};

export default StatsPanel;
