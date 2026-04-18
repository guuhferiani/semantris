import React from 'react';
import { History, MessageSquare } from 'lucide-react';

const HistoryPanel = ({ history }) => {
  return (
    <div className="mt-6 border-t border-slate-800 pt-4">
      <div className="flex items-center gap-2 mb-3 text-slate-500 uppercase tracking-widest text-[10px]">
        <History size={12} /> Histórico de Jogadas
      </div>
      
      <div className="space-y-2 max-h-32 overflow-y-auto pr-2 custom-scrollbar">
        {history.length === 0 && (
          <p className="text-slate-700 text-xs italic">Nenhuma jogada realizada ainda.</p>
        )}
        
        {history.map((item, idx) => (
          <div key={idx} className="flex items-center justify-between bg-slate-900/40 p-2 rounded border border-slate-800/50">
            <div className="flex items-center gap-2">
              <MessageSquare size={10} className="text-neon-blue" />
              <span className="text-xs font-bold text-slate-300 uppercase">{item.input}</span>
            </div>
            <div className="flex gap-2 items-center">
              <span className="text-[10px] text-slate-500">→ {item.match}</span>
              <span className="text-[10px] font-bold text-green-500">+{item.points}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HistoryPanel;
