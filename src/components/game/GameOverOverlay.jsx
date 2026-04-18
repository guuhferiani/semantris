import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, RefreshCcw } from 'lucide-react';

const GameOverOverlay = ({ score, onRestart }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="absolute inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex flex-col items-center justify-center p-8 text-center"
    >
      <motion.div
        initial={{ scale: 0.8, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="max-w-xs w-full"
      >
        <div className="bg-yellow-500/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-yellow-500/50">
          <Trophy size={40} className="text-yellow-500" />
        </div>
        
        <h2 className="text-4xl font-black mb-2 neon-text">FIM DE JOGO</h2>
        <p className="text-slate-500 text-xs uppercase tracking-[0.3em] mb-8">O tabuleiro transbordou!</p>
        
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 mb-10">
          <div className="text-[10px] text-slate-500 uppercase tracking-widest mb-1">Pontuação Final</div>
          <div className="text-5xl font-bold text-white">{score}</div>
        </div>

        <button 
          onClick={onRestart}
          className="w-full py-4 bg-neon-blue text-slate-950 font-black rounded-lg flex items-center justify-center gap-3 hover:bg-white transition-all shadow-lg shadow-neon-blue/20 group"
        >
          <RefreshCcw size={20} className="group-hover:rotate-180 transition-transform duration-500" />
          REINICIAR PARTIDA
        </button>
      </motion.div>
    </motion.div>
  );
};

export default GameOverOverlay;
