import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const WordBoard = ({ blocks }) => {
  return (
    <div className="flex-1 overflow-hidden flex flex-col justify-end gap-2 p-2 min-h-[300px]">
      <AnimatePresence mode="popLayout">
        {blocks.map((block, index) => (
          <motion.div
            key={block.id}
            layout
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0, filter: 'blur(8px)', transition: { duration: 0.2 } }}
            className={`p-3 rounded border flex justify-between items-center shadow-lg transition-colors ${
              index === 0 
                ? 'bg-neon-blue/20 border-neon-blue shadow-neon-blue/20' 
                : 'bg-slate-800/40 border-slate-700'
            }`}
          >
            <span className="tracking-[0.2em] uppercase text-sm font-bold">
              {block.word}
            </span>
            <div className={`w-2 h-2 rounded-full ${index === 0 ? 'bg-neon-blue animate-pulse' : 'bg-slate-600'}`}></div>
          </motion.div>
        ))}
      </AnimatePresence>
      
      {blocks.length === 0 && (
        <div className="h-full flex items-center justify-center text-slate-600 italic text-sm">
          Aguardando palavras...
        </div>
      )}
    </div>
  );
};

export default WordBoard;
